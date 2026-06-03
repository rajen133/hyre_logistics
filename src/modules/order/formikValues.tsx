import {
  CountryType,
  IConsignee,
  IOrderItems,
  IPackageCharge,
  IPackageInvoice,
  IPackageInvoiceItem,
  IPickupAgent,
  IShipper,
  IUserPackageOrderPayload,
} from "interfaces";
import moment from "moment/moment";
import * as yup from "yup";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_DIGITS_REGEX = /^[0-9]+$/;
const NEPALI_MOBILE_REGEX = /^(97|98)\d{8}$/;
const MIN_PHONE_LENGTH = 7;
const MAX_PHONE_LENGTH = 15;

const normalizePhone = (value?: string) =>
  String(value || "")
    .replace(/[\s+-]/g, "")
    .trim();

const optionalEmailValidation = yup
  .string()
  .trim()
  .test("strict-email", " ", (value) => !value || EMAIL_REGEX.test(value));

const isValidGenericPhoneNumber = (value?: string) =>
  Boolean(
    value &&
      PHONE_DIGITS_REGEX.test(value) &&
      value.length >= MIN_PHONE_LENGTH &&
      value.length <= MAX_PHONE_LENGTH
  );

const isValidNepaliMobileNumber = (value?: string) =>
  Boolean(value && NEPALI_MOBILE_REGEX.test(value));

export const AssignRiderValues = (values?: Partial<IPickupAgent>) => ({
  name: values?.name,
  email: values?.email,
  remarks: values?.remarks,
  phone: values?.phone,
  vendor: values?.vendor?._id,
});
export const PackageItemsValues = (values?: Partial<IOrderItems>) => ({
  commodity: values?.commodity || [],
  ...(values?.customCommodity ? { customCommodity: values.customCommodity } : {}),
  description: values?.description,
  serialNumber: values?.serialNumber,
  length: values?.length || 0,
  breadth: values?.breadth || 0,
  height: values?.height || 0,
  weight: values?.weight,
  volumetricWeight: values?.volumetricWeight,
  chargeableWeight: values?.chargeableWeight,
  quantityInBox: values?.quantityInBox,
  isHandleWithCare: values?.isHandleWithCare || false,
});
export const ChargesValues = (values?: Partial<IPackageCharge>) => ({
  title: values?.title,
  description: values?.description,
  amount: values?.amount,
});

export const InvoicePackageValues = (values?: Partial<IPackageInvoiceItem>) => ({
  packageNumber: values?.packageNumber,
  serialNumber: values?.serialNumber,
  particular: values?.particular,
  HS_CODE: values?.HS_CODE,
  unitType: values?.unitType,
  quantity: values?.quantity,
  unitWeight: values?.unitWeight, // in KG
  totalWeight: values?.totalWeight,
  unitRate: values?.unitRate,
  amount: values?.amount,
});

export const ConsigneeValues = (values?: Partial<IConsignee>) => ({
  consignee: {
    name: values?.name,
    email: values?.email,
    country: values?.country,
    phone: values?.phone,
    secondaryPhone: values?.secondaryPhone,
    address: {
      street: values?.address?.street,
      city: values?.address?.city,
      county: values?.address?.county,
      postalCode: values?.address?.postalCode,
    },
  },
});

export const ShipperValues = (values?: Partial<IShipper>) => ({
  shipper: {
    phone: values?.phone,
    name: values?.name,
    address: values?.address,
    email: values?.email,
    landmark: values?.landmark,
  },
});

export const PickupDetailsValues = (values?: Partial<IUserPackageOrderPayload>) => ({
  isSelfDrop: values?.isSelfDrop || false,
  pickupTimeSlot: values?.pickupTimeSlot,
  specialInstructionByCustomer: values?.specialInstructionByCustomer,
  itemsCustomer: values?.itemsCustomer || [],
});

export const InvoiceValues = (values?: Partial<IPackageInvoice>) => ({
  invoice: {
    invoiceNumber: values?.invoiceNumber, // same as wayBillNumber
    invoiceDate: values?.invoiceDate || moment().format("YYYY-MM-DD"), // invoice date w.r.t invoice
    referenceNumber: values?.referenceNumber, // invoice number w.r.t invoice
    shipmentValue: values?.shipmentValue,
    invoiceType: values?.invoiceType,
    currency: values?.currency,
    INCOTerms: values?.INCOTerms,
    note: values?.note,
    items: values?.items?.map((e) => InvoicePackageValues(e)) || [],
    totalWeight: values?.totalWeight,
    invoiceAmount: values?.invoiceAmount,
  },
});

const phoneValidation = yup
  .string()
  .required(" ")
  .test("phone-valid", "Enter a valid phone number without the country code", (value) => {
    return isValidGenericPhoneNumber(value);
  });

const getRootOrderValues = (context: yup.TestContext) => {
  const lastAncestor = context.from?.[context.from.length - 1];
  return (lastAncestor?.value || {}) as Partial<IUserPackageOrderPayload>;
};

export const ShipperValidationSchema = yup.object().shape({
  shipper: yup.object().shape({
    name: yup?.string().required(" "),
    phone: phoneValidation.test(
      "nepal-shipper-phone",
      "Enter a valid Nepali mobile number starting with 97 or 98",
      function (value) {
        if (!value) return false;

        const rootValues = getRootOrderValues(this);
        if (rootValues?.sourceCountry !== CountryType.NEPAL) {
          return true;
        }

        return isValidNepaliMobileNumber(value);
      }
    ),
    address: yup?.string().required(" "),
    email: optionalEmailValidation,
  }),
});
export const ChargesValidationSchema = yup.object().shape({
  charges: yup.array().of(
    yup.object().shape({
      title: yup?.string().required(" "),
      description: yup?.string(),
      amount: yup?.number().min(0, " ").required(" "),
    })
  ),
});

export const ConsigneeValidationSchema = yup.object().shape({
  consignee: yup.object().shape({
    name: yup?.string().required(" "),
    phone: phoneValidation,
    secondaryPhone: yup
      .string()
      .nullable()
      .notRequired()
      .test(
        "different-from-phone",
        "Secondary phone must be different from phone",
        function (value) {
          if (!value) return true;

          const phone = this.parent.phone;
          return normalizePhone(value) !== normalizePhone(phone);
        }
      ),
    email: optionalEmailValidation,
    address: yup.object().shape({
      street: yup.string().required(" "),
      city: yup.string(),
      county: yup.string(),
      postalCode: yup.string(),
    }),
  }),
});

export const AssignRiderValidationSchema = yup.object().shape({
  name: yup?.string().required(" "),
  email: optionalEmailValidation,
  phone: yup?.string().required(" "),
});

export const ItemValidationSchema = yup.object().shape({
  commodity: yup?.array().of(
    yup.mixed().test("commodity-id-or-object", " ", (value) => {
      if (!value) return false;
      if (typeof value === "string") return value.trim().length > 0;
      if (typeof value === "object") {
        const commodityID = (value as { _id?: string })._id;
        return typeof commodityID === "string" && commodityID.trim().length > 0;
      }
      return false;
    })
  ),
  customCommodity: yup?.array().of(yup.string()),
  description: yup?.string().required(" "),
  length: yup?.number().min(0, " ").required(" "),
  height: yup?.number().min(0, " ").required(" "),
  breadth: yup?.number().min(0, " ").required(" "),
  weight: yup?.number().min(0, " ").required(" "),
});

export const PickupDetailsValidationSchema = yup.object().shape({
  isSelfDrop: yup.boolean(),
  pickupTimeSlot: yup.string(),
  itemsCustomer: yup.array().of(ItemValidationSchema),
});
