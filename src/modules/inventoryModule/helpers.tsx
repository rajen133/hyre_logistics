import {
  DiscountAmountTypeEnum,
  InventoryProductInterface,
  InventoryReportInterface,
  InventoryVendorInterface,
  ProductRequestInterface,
  PurchaseOrderInterface,
  PurchaseOrderProductInterface,
  PurchaseOrderStatusEnum,
  StatusColorEnum,
} from "interfaces";
import * as yup from "yup";
import { ProductRequestFormInterface } from "./interface";

export const VendorFormik = {
  initialValues: (values?: Partial<InventoryVendorInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      name: values?.name,
      address: values?.address,
      email: values?.email,
      contact_no: values?.contact_no,
      contact_person: values?.contact_person,
      pan: values?.pan,
      vat: values?.vat,
    };
  },
  validationSchema: yup.object().shape({
    name: yup.string().required("Name is required"),
    address: yup.string().required("Address is required"),
    contact_no: yup.string().required("Contact number is required"),
    contact_person: yup.string().required("Contact name is required"),
    email: yup.string().required("Email is required"),
  }),
};
export const ProductFormik = {
  initialValues: (values?: Partial<InventoryProductInterface>) => {
    return {
      ...(values?.id
        ? { id: values?.id }
        : {
            stocked_qty: values?.stocked_qty,
          }),
      name: values?.name,
      sku: values?.sku,
      price: values?.price,
      image: {
        cover: values?.image?.cover,
      },
      description: values?.description,
      unit: values?.unit,
    };
  },
  validationSchema: (isEdit: boolean) =>
    yup.object().shape({
      name: yup.string().required(" "),
      unit: yup.string().required(" "),
      sku: yup.string().required(" "),
      price: yup.number().typeError(" ").min(0, " ").required(" "),

      ...(!isEdit
        ? { stocked_qty: yup.number().typeError(" ").min(0, " ").required(" ") }
        : {}),
    }),
};
export const PurchaseOrderFormik = {
  productValues: (values?: Partial<PurchaseOrderProductInterface>) => {
    return {
      product_id: values?.product_id,
      price: values?.price,
      price_per_unit: values?.price_per_unit || 0,
      quantity: values?.quantity || 0,
    };
  },
  initialValues: (values?: Partial<PurchaseOrderInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      vendor_id: values?.vendor_id,
      purchase_order:
        values?.purchase_order?.length > 0
          ? values?.purchase_order?.map((e) => {
              return PurchaseOrderFormik.productValues(e);
            })
          : [PurchaseOrderFormik.productValues()],
      description: values?.description,
    };
  },
  validationSchema: yup.object().shape({
    vendor_id: yup.string().required(" "),
    purchase_order: yup.array().of(
      yup.object().shape({
        product_id: yup.string().required(" "),
        price_per_unit: yup.number().typeError(" ").min(0, " ").required(" "),
        quantity: yup.number().typeError(" ").min(1, " ").required(" "),
      }),
    ),
  }),
};

export const ProductRequestFormik = {
  productValues: (values?: Partial<PurchaseOrderProductInterface>) => {
    return {
      product_id: values?.product_id,
      quantity: values?.quantity || 0,
    };
  },
  initialValues: (values?: Partial<ProductRequestInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      user_id: values?.user_id,
      products:
        values?.product_request?.length > 0
          ? values?.product_request?.map((e) => {
              return ProductRequestFormik.productValues(e);
            })
          : [ProductRequestFormik.productValues()],
      description: values?.description,
    };
  },
  validationSchema: yup.object().shape({
    user_id: yup.string().required(" "),
    products: yup.array().of(
      yup.object().shape({
        product_id: yup.string().required(" "),
        quantity: yup.number().typeError(" ").min(1, " ").required(" "),
      }),
    ),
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

export const getInventoryStatusColor = (status: PurchaseOrderStatusEnum) => {
  switch (status) {
    case PurchaseOrderStatusEnum.APPROVED:
      return StatusColorEnum.GREEN;
    case PurchaseOrderStatusEnum.DECLINED:
      return StatusColorEnum.RED;
    case PurchaseOrderStatusEnum.PENDING:
      return StatusColorEnum.YELLOW;
    case PurchaseOrderStatusEnum.RECEIVED:
      return StatusColorEnum.BLUE;
    default:
      return StatusColorEnum.PINK;
  }
};
