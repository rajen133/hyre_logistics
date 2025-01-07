import {
  DiscountAmountTypeEnum,
  InventoryProductInterface,
  InventoryVendorInterface,
  ProductRequestInterface,
  PurchaseOrderInterface,
} from "interfaces";
import * as yup from "yup";
import { ProductRequestFormInterface } from "./interface";
import { useMemo } from "react";

export const VendorFormik = {
  initialValues: (values?: Partial<InventoryVendorInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      name: values?.name,
      address: values?.address,
      email: values?.email,
      contact_no: values?.contact_no,
      contact_person: values?.contact_person,
    };
  },
  validationSchema: yup.object().shape({
    name: yup.string().required("Name is required"),
    address: yup.string().required("Address is required"),
    contact_no: yup.string().required("Contact Number is required"),
    contact_person: yup.string().required("Contact name is required"),
    email: yup.string().required("Email is required"),
  }),
};
export const ProductFormik = {
  initialValues: (values?: Partial<InventoryProductInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      name: values?.name,
      sku: values?.sku,
      price: values?.price,
      stocked_qty: values?.stocked_qty,
    };
  },
  validationSchema: yup.object().shape({
    name: yup.string().required("Name is required"),
    sku: yup.string().required("SKU is required"),
    price: yup
      .number()
      .typeError("Invalid")
      .min(0, "Invalid")
      .required("Contact Number is required"),
    stocked_qty: yup
      .number()
      .typeError("Invalid")
      .min(0, "Invalid")
      .required("Stocked quantity is required"),
  }),
};
export const PurchaseOrderFormik = {
  initialValues: (values?: Partial<PurchaseOrderInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      vendor_id: values?.vendor_id,
      product_id: values?.product_id,
      price: values?.price,
      price_per_unit: values?.price_per_unit,
      qty: values?.qty,
    };
  },
  validationSchema: yup.object().shape({
    vendor_id: yup.string().required("Vendor is required"),
    product_id: yup.string().required("Product is required"),
    price_per_unit: yup
      .number()
      .typeError("Invalid")
      .min(0, "Invalid")
      .required("Contact Number is required"),
    qty: yup
      .number()
      .typeError("Invalid")
      .min(0, "Invalid")
      .required("quantity is required"),
  }),
};

export const ProductRequestFormik = {
  initialValues: (values?: Partial<ProductRequestInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      user_id: values?.user_id,
      product_id: values?.product_id,
      qty: values?.qty,
    };
  },
  validationSchema: yup.object().shape({
    product_id: yup.string().required("Product is required"),
    qty: yup
      .number()
      .typeError("Invalid")
      .min(0, "Invalid")
      .required("quantity is required"),
  }),
};

export const ProductRequestInstantBillingFormik = {
  initialValues: (values?: Partial<ProductRequestFormInterface>) => {
    return {
      type: "cr",
      fee_category_id: values?.fee_category_id,
      request_id: values?.request_id,
      discount_type: values?.discount_type || DiscountAmountTypeEnum.AMOUNT,
      year_id: values?.year_id,
      student_id: values?.student_id,
      month: values?.month,
      products: values?.products || [],
      paid_by: {
        name: values?.paid_by?.name,
        contact_number: values?.paid_by?.contact_number,
      },
    };
  },
  validationSchema: (addStudentFee?: boolean) =>
    yup.object().shape({
      year_id: yup.string().required(" "),
      fee_category_id: yup.string().when((values, schema) => {
        if (addStudentFee) {
          return schema.required(" ");
        }
        return schema;
      }),
      student_id: yup.string().required(" "),
      month: yup.string().required(" "),
      paid_by: yup.object().shape({
        name: yup.string().when((values, schema) => {
          if (!addStudentFee) {
            return schema.required(" ");
          }
          return schema;
        }),
        contact_number: yup.string().when((values, schema) => {
          if (!addStudentFee) {
            return schema.required(" ");
          }
          return schema;
        }),
      }),
      products: yup.array().of(
        yup.object().shape({
          id: yup.string().required(" "),
          name: yup.string().required(" "),
          price_per_unit: yup.number().typeError(" ").min(0, " ").required(" "),
          qty: yup.number().typeError(" ").min(0, " ").required(" "),
          discount: yup
            .number()
            .min(0, " ")
            .when((values, schema, context) => {
              if (
                context?.context?.discount_type ===
                DiscountAmountTypeEnum.PERCENTAGE
              ) {
                return schema.max(100, " ");
              }
              return schema;
            }),
        }),
      ),
    }),
};

export const CalculateBillRequestAmountHandler = (
  values: ProductRequestFormInterface,
) => {
  // calculating amount of each product
  let products = values?.products?.map((e) => {
    let subTotal = e?.qty * e?.price_per_unit;
    const discountAmount = (() => {
      let amount: number;
      let discountValue = e?.discount || 0;
      if (values?.discount_type == DiscountAmountTypeEnum.PERCENTAGE) {
        amount = subTotal * (discountValue / 100);
      } else {
        amount = discountValue;
      }
      return amount;
    })();
    const total = subTotal - discountAmount;
    return {
      subTotal,
      discountAmount,
      total,
    };
  });
  const subTotal = (() => {
    let amount = 0;
    products?.forEach((_e) => {
      amount += _e?.subTotal;
    });
    return amount;
  })();
  const discount = (() => {
    let amount = 0;
    products?.forEach((_e) => {
      amount += _e?.discountAmount;
    });
    return amount;
  })();
  const total = subTotal - discount;
  return {
    subTotal,
    discount,
    total,
    products: products,
  };
};
