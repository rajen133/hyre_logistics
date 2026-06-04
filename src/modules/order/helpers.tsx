import {
  CarrierInterface,
  CountryType,
  IDeliveryType,
  IOrder,
  IOrderItems,
  IUserPackageOrderPayload,
  PackageStatusEnum,
  VALID_STATUS_TRANSITIONS,
  IDeliveryDaysLabel,
  IPackageInvoiceItem,
  ISerialNumber,
} from "interfaces";
import { FITTab } from "constant";
import * as yup from "yup";
import { calcVolumetricWeight } from "utils";
import moment from "moment";
import { SAMPLE_ADDRESS_BY_COUNTRY } from "./constants";
import {
  ChargesValues,
  ConsigneeValues,
  InvoiceValues,
  PackageItemsValues,
  ShipperValues,
  ConsigneeValidationSchema,
  ChargesValidationSchema,
  ItemValidationSchema,
  ShipperValidationSchema,
} from "./formikValues";

export type OrderRateReference =
  | string
  | {
      _id?: string;
      carrierId?: string | CarrierInterface | null;
      deliveryType?: string | IDeliveryType | null;
    }
  | null
  | undefined;

const FORWARDING_LINK_REGEX =
  /^https?:\/\/(?:www\.)?(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(?::\d+)?(?:\/[^\s]*)?$/;

const getOrderRateReference = (rateID?: OrderRateReference) =>
  rateID && typeof rateID === "object" ? rateID : undefined;

export const getOrderRateId = (rateID?: OrderRateReference) => {
  if (!rateID) return "";
  if (typeof rateID === "string") return rateID;
  return rateID?._id || "";
};

export const getOrderCarrier = (order?: Pick<IOrder, "carrier" | "rateID" | "isFIT">) => {
  if (!order) return undefined;
  if (order.isFIT) return order.carrier;

  return getOrderRateReference(order.rateID)?.carrierId ?? order.carrier;
};

export const getOrderCarrierName = (order?: Pick<IOrder, "carrier" | "rateID" | "isFIT">) => {
  const carrier = getOrderCarrier(order);
  return typeof carrier === "string" ? carrier : carrier?.name;
};

export const getOrderCarrierLogo = (order?: Pick<IOrder, "carrier" | "rateID" | "isFIT">) => {
  const carrier = getOrderCarrier(order);
  return typeof carrier === "string" ? undefined : carrier?.logo;
};

export const getOrderDeliveryType = (order?: Pick<IOrder, "deliveryType" | "rateID" | "isFIT">) => {
  if (!order) return undefined;
  if (order.isFIT) return order.deliveryType;

  return getOrderRateReference(order.rateID)?.deliveryType ?? order.deliveryType;
};

export const getOrderDeliveryTypeName = (
  order?: Pick<IOrder, "deliveryType" | "rateID" | "isFIT">,
  deliveryTypeObject?: Record<string, IDeliveryType>
) => {
  const deliveryType = getOrderDeliveryType(order);
  if (typeof deliveryType === "string") {
    return deliveryTypeObject?.[deliveryType]?.name;
  }

  return deliveryType?.name;
};

export const FITFormik = {
  initialValues: (values?: Partial<IOrder>): any => {
    return {
      ...(values?._id ? { _id: values?._id } : {}),
      ...(values?.status ? { status: values?.status } : {}),
      bookedDate: values?.bookedDate || moment().format("YYYY-MM-DD"),
      trackingID: values?.trackingID,
      vendor: values?.vendor?._id,
      rateID: getOrderRateId(values?.rateID),
      forwardingNumber: values?.forwardingNumber,
      forwardingLink: values?.forwardingLink,
      serviceProvider: values?.serviceProvider, // like DHL - DHL EXPRESS-EX LHR
      carrier: values?.carrier,
      isFIT: values?.isFIT ?? true,
      isDox: values?.isDox || false,

      sourceCountry: values?.sourceCountry,
      destinationCountry: values?.destinationCountry,
      deliveryType: values?.deliveryType?._id,

      itemsVendor: values?.itemsVendor?.map((e) => PackageItemsValues(e)) || [
        PackageItemsValues({ serialNumber: 1 }),
      ],

      charges: values?.charges?.map((e) => ChargesValues(e)) || [],

      media: values?.media || [],

      ...ConsigneeValues(values?.consignee),
      ...ShipperValues(values?.shipper),
      ...InvoiceValues(values?.invoice),
    };
  },
  validationSchema: () =>
    yup
      .object()
      .shape({
        sourceCountry: yup.string().required(" "),
        destinationCountry: yup.string().required(" "),
        forwardingLink: yup
          .string()
          .nullable()
          .test("valid-forwarding-link", "Enter a valid URL", (value) => {
            if (!value) return true;
            return FORWARDING_LINK_REGEX.test(value.trim());
          }),
        rateID: yup
          .string()
          .when("isFIT", ([isFIT], schema) =>
            isFIT ? schema.notRequired() : schema.required(" ")
          ),
        deliveryType: yup
          .string()
          .when("isFIT", ([isFIT], schema) =>
            isFIT ? schema.required(" ") : schema.notRequired()
          ),
        itemsVendor: yup.array().of(ItemValidationSchema),
      })
      .concat(ShipperValidationSchema)
      .concat(ConsigneeValidationSchema)
      .concat(ChargesValidationSchema),
};

export const OrderFormik = {
  initialValues: (values?: Partial<IUserPackageOrderPayload>) => {
    return {
      vendor: values?.vendor,
      deliveryType: values?.deliveryType,
      sourceCountry: values?.sourceCountry,
      destinationCountry: values?.destinationCountry,
      isSelfDrop: values?.isSelfDrop || false,
      isDox: values?.isDox || false,
      pickupTimeSlot: values?.pickupTimeSlot,
      specialInstructionByCustomer: values?.specialInstructionByCustomer,
      itemsCustomer: values?.itemsCustomer?.map((e) => PackageItemsValues()) || [
        PackageItemsValues({
          weight: 1,
        }),
      ],
      ...ConsigneeValues(values?.consignee),
      ...ShipperValues(values?.shipper),
    };
  },
  validationSchema: yup
    .object()
    .shape({
      isSelfDrop: yup.boolean(),
      vendor: yup.string().required(" "),
      deliveryType: yup.string().required(" "),
      sourceCountry: yup.string().required(" "),
      destinationCountry: yup.string().required(" "),
      pickupTimeSlot: yup.string(),
      itemsCustomer: yup.array().of(
        yup.object().shape({
          description: yup?.string().required(" "),
          weight: yup?.number().positive("").required(" "),
        })
      ),
    })
    .concat(ConsigneeValidationSchema)
    .concat(ShipperValidationSchema),
};

export const calculatePackageWeight = (orderItems: IOrderItems[]) => {
  let totalWeight = 0,
    totalVolWeight = 0,
    chargeableWeight = 0;

  orderItems?.forEach((e) => {
    totalWeight += e?.weight;
    totalVolWeight += calcVolumetricWeight(e?.length, e?.breadth, e?.height);
    chargeableWeight += Math.max(e?.weight, calcVolumetricWeight(e?.length, e?.breadth, e?.height));
  });

  return { totalVolWeight, totalWeight, chargeableWeight };
};

export const getEditableFields = (status: PackageStatusEnum) => {
  const statusOrder = VALID_STATUS_TRANSITIONS?.[status]?.order;
  return {
    isPickupDetailsEditable: statusOrder >= 0 && statusOrder <= 9,
    showVerifiedPackage: statusOrder >= 11,
    canEditPackages: statusOrder >= 9 && statusOrder <= 12,
    isConsigneeEditable: statusOrder <= 12 && statusOrder >= 0, // Consignee editable from order 0 to 12
    isShipperEditable: statusOrder <= 12 && statusOrder >= 0, // Shipper and assigned rider editable from order 0 to 12
    isAssignedRiderEditable: statusOrder <= 9,
    canAcceptCashPayment: statusOrder >= 11 && statusOrder <= 14, // Cash payment allowed from order 11 to 14
    showPickupAgentInfo: statusOrder >= 9,
    takeLocationAsInputInTimeline: statusOrder >= 12,
    canEditOrdersByVendor: statusOrder >= 9 && statusOrder <= 30,
  };
};

export const CanPay = (order: IOrder) => {
  const statusOrder = VALID_STATUS_TRANSITIONS?.[order?.status]?.order;
  const isFreightFinal = order?.isFreightFinal;
  const hasPaid = order?.payment.hasPaid;
  return statusOrder >= 11 && statusOrder <= 14 && !hasPaid && isFreightFinal;
};

export const getDeliveryDaysLabel = ({ min, max }: IDeliveryDaysLabel) => {
  const hasMin = Number.isFinite(min);
  const hasMax = Number.isFinite(max);

  if (!hasMin && !hasMax) return null;
  if (hasMin && !hasMax) return `${min}`;
  if (!hasMin && hasMax) return `${max}`;
  if (min === max) return `${min}`;

  return `${min}-${max}`;
};

export const getSerialNumberByPackage = ({ items, currentIndex, packageNumber }: ISerialNumber) => {
  if (!packageNumber) return 0;
  const count = items?.filter(
    (item, index) => index < currentIndex && item.packageNumber === packageNumber
  ).length;
  return count + 1;
};
const formatCountryLabel = (country?: CountryType) =>
  String(country || "destination")
    .toLowerCase()
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");

export const getSampleAddressPlaceholder = (country?: CountryType) => {
  const samples = country ? SAMPLE_ADDRESS_BY_COUNTRY[country] : undefined;
  if (samples?.length) {
    return samples[Math.floor(Math.random() * samples.length)];
  }

  return `e.g. 14 Main Street, City Center, ${formatCountryLabel(country)}`;
};

const DELIVERY_SUGGESTION_PREFIX = ["Foods", "Clothes"];
const DELIVERY_SUGGESTION_POOL = [
  "Dry meat",
  "Achaar",
  "Snacks",
  "Spices",
  "Tea",
  "Pickles",
  "Instant noodles",
  "Biscuits",
  "Traditional sweets",
  "Jackets",
  "Shoes",
  "Winter wear",
];

export const getDeliveryDescriptionSuggestions = () => {
  const shuffledPool = [...DELIVERY_SUGGESTION_POOL].sort(() => Math.random() - 0.5);
  return [...DELIVERY_SUGGESTION_PREFIX, ...shuffledPool.slice(0, 3)];
};

export const getAvailableDeliveryDescriptionSuggestions = (selectedValues: string[] = []) => {
  const normalizedSelected = new Set(
    selectedValues.map((value) => value.trim().toLowerCase()).filter(Boolean)
  );

  const prefixSuggestions = DELIVERY_SUGGESTION_PREFIX.filter(
    (value) => !normalizedSelected.has(value.toLowerCase())
  );

  const shuffledPool = [...DELIVERY_SUGGESTION_POOL]
    .filter((value) => !normalizedSelected.has(value.toLowerCase()))
    .sort(() => Math.random() - 0.5);

  return [...prefixSuggestions, ...shuffledPool].slice(0, 5);
};

// For Edit order validation schema
//for order tab
export const EditOrderValidationSchema = yup
  .object()
  .shape({
    sourceCountry: yup.string().required(" "),
    destinationCountry: yup.string().required(" "),
    rateID: yup
      .string()
      .when("isFIT", ([isFIT], schema) => (isFIT ? schema.notRequired() : schema.required(" "))),
    deliveryType: yup
      .string()
      .when("isFIT", ([isFIT], schema) => (isFIT ? schema.required(" ") : schema.notRequired())),
    vendor: yup.string().required(" "),
    isDox: yup.boolean(),
  })
  .concat(ShipperValidationSchema)
  .concat(ConsigneeValidationSchema);

// for parcels tab
export const EditParcelsValidationSchema = yup.object().shape({
  itemsVendor: yup.array().of(ItemValidationSchema).min(1, " "),
});

// for invoice tab
export const EditInvoiceValidationSchema = yup
  .object()
  .shape({
    invoice: yup.object().shape({
      invoiceNumber: yup.string().required(" "),
      invoiceDate: yup.string().required(" "),
    }),
    charges: yup.array().of(
      yup.object().shape({
        amount: yup.number().min(0).required(" "),
      })
    ),
  })
  .concat(ChargesValidationSchema);

// export all tabs schema
export const EditFITValidationSchemas = {
  ORDER: EditOrderValidationSchema,
  PARCELS: EditParcelsValidationSchema,
  INVOICE: EditInvoiceValidationSchema,
};

export const normalizeFitItemsPayload = (itemsVendor?: IOrder["itemsVendor"]) =>
  itemsVendor?.map((item) => ({
    ...item,
    commodity:
      item?.commodity?.flatMap((commodityItem) => {
        if (typeof commodityItem === "string") return [commodityItem];
        return commodityItem?._id ? [commodityItem._id] : [];
      }) || [],
    customCommodity: item?.customCommodity?.map((entry) => entry?.trim()).filter(Boolean) || [],
  })) || [PackageItemsValues({ serialNumber: 1 })];

export const buildTabPayload = (tab: FITTab, values: IOrder) => {
  const base = values?._id ? { _id: values._id } : {};
  const resolvedDeliveryType =
    typeof values?.deliveryType === "string" ? values.deliveryType : values?.deliveryType?._id;
  const resolvedRateId = getOrderRateId(values?.rateID) || undefined;
  switch (tab) {
    case FITTab.ORDER:
      return {
        ...base,
        vendor: values.vendor,
        bookedDate: values?.bookedDate || moment().format("YYYY-MM-DD"),
        trackingID: values?.trackingID,
        forwardingNumber: values?.forwardingNumber,
        forwardingLink: values?.forwardingLink,
        serviceProvider: values?.serviceProvider,
        carrier: values?.carrier,
        rateID: resolvedRateId,
        deliveryType: resolvedDeliveryType ?? null,
        sourceCountry: values.sourceCountry,
        destinationCountry: values.destinationCountry,
        isDox: values.isDox,
        shipper: {
          name: values.shipper?.name,
          email: values.shipper?.email,
          phone: values.shipper?.phone,
          address: values.shipper?.address,
          landmark: values.shipper?.landmark,
        },
        consignee: {
          name: values.consignee?.name,
          email: values.consignee?.email,
          phone: values.consignee?.phone,
          secondaryPhone: values.consignee?.secondaryPhone,
          address: {
            street: values.consignee?.address?.street,
            city: values.consignee?.address?.city,
            county: values.consignee?.address?.county,
            postalCode: values.consignee?.address?.postalCode,
          },
        },
      };

    case FITTab.PARCELS:
      return {
        ...base,
        itemsVendor: normalizeFitItemsPayload(values?.itemsVendor),
      };

    case FITTab.INVOICE:
      return {
        ...base,
        invoice: values.invoice,
        charges: values.charges,
      };

    default:
      return base;
  }
};
