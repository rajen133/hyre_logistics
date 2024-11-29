import {
  InventoryProductInterface,
  InventoryPurchaseOrderInterface,
  InventoryPurchaseRequestInterface,
  InventoryVendorInterface,
  PurchaseOrderStatusEnum,
  StatusColorEnum,
} from "interfaces";
import * as yup from "yup";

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
  initialValues: (values?: Partial<InventoryPurchaseOrderInterface>) => {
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
  initialValues: (values?: Partial<InventoryPurchaseRequestInterface>) => {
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

export const getColorByStatus = (status: PurchaseOrderStatusEnum) => {
  switch (status) {
    case PurchaseOrderStatusEnum.APPROVED:
      return StatusColorEnum.GREEN;
    case PurchaseOrderStatusEnum.PENDING:
      return StatusColorEnum.YELLOW;
    case PurchaseOrderStatusEnum.DECLINED:
      return StatusColorEnum.RED;
  }
};
