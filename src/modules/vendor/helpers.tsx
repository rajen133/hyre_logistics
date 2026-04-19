import {
  CountryType,
  CourierRateType,
  ICourierRate,
  ICourierRateCharge,
  IVendor,
} from "interfaces";
import { DEFAULT_TIMEZONE } from "constant";
import moment from "moment";
import * as yup from "yup";
import { ICountryShippingRateForm, ICourierDeliveryRateForm, ICourierRateForm } from "./interface";

export interface IVendorFormValues {
  _id?: string;
  name: string;
  slug: string;
  isFeatured: boolean;
  vendorID?: string;
  service: string;
  vendorType: string;
  displayPicture?: string;
  legalName?: string;
  logo?: string;
  website?: string;
  primaryEmail?: string;
  phone?: string;
  secondaryPhone?: string;
  badge?: string;
  serviceArea: string;
  pan: {
    number?: string;
    image: string;
    isVatRegistered: boolean;
    remarks?: string;
  };
  ocr: {
    number?: string;
    image: string;
    remarks?: string;
  };
  ward: {
    number?: string;
    image?: string;
    remarks?: string;
  };
  contract: {
    document?: string;
    description?: string;
  };
  address: {
    street?: string;
    city?: string;
    county?: string;
    postalCode?: string;
  };
}

const normalizeOptionalNumber = (value: unknown): number | undefined => {
  if (value === "" || value === null || value === undefined) return undefined;
  if (typeof value === "number") {
    return Number.isNaN(value) ? undefined : value;
  }
  const normalized = Number(value);
  return Number.isNaN(normalized) ? undefined : normalized;
};

export const VendorFormik = {
  initialValue: (values?: Partial<IVendor>): IVendorFormValues => {
    return {
      ...(values?._id ? { _id: values?._id } : {}),
      name: values?.name || "",
      slug: values?.slug || "",
      isFeatured: values?.isFeatured || false,
      vendorID: values?.vendorID,
      service: values?.service || "HYRE_CARGO",
      vendorType: values?.vendorType || "vendor:international_cargo",
      displayPicture: values?.displayPicture,
      legalName: values?.legalName,
      logo: values?.logo,
      website: values?.website,
      primaryEmail: values?.primaryEmail,
      phone: values?.phone,
      secondaryPhone: values?.secondaryPhone,
      badge: values?.badge?._id,
      serviceArea: values?.serviceArea || "",
      pan: {
        number: values?.pan?.number,
        image: values?.pan?.image || "",
        isVatRegistered: values?.pan?.isVatRegistered || false,
        remarks: values?.pan?.remarks,
      },
      ocr: {
        number: values?.ocr?.number,
        image: values?.ocr?.image || "",
        remarks: values?.ocr?.remarks,
      },
      ward: {
        number: values?.ward?.number,
        image: values?.ward?.image,
        remarks: values?.ward?.remarks,
      },
      contract: {
        document: values?.contract?.document,
        description: values?.contract?.description,
      },
      address: {
        street: values?.address?.street,
        city: values?.address?.city,
        county: values?.address?.county,
        postalCode: values?.address?.postalCode,
      },
    };
  },
  validationSchema: yup.object().shape({
    name: yup.string().required(" "),
    slug: yup
      .string()
      .matches(
        /^[a-z][a-z0-9-]{2,9}$/,
        "Slug must start with a letter and only include lowercase letters, numbers and hyphen (3-10 chars)."
      )
      .required(" "),
    legalName: yup.string().required(" "),
    vendorType: yup.string().required(" "),
    primaryEmail: yup.string().email().required(" "),
    phone: yup.string().required(""),
    serviceArea: yup.string().required(" "),
  }),
};

export const CourierRateFormik = {
  rateValues: (values?: Partial<ICourierRateCharge>) => ({
    ...(values?._id ? { _id: values?._id } : {}),
    minKG: values?.minKG,
    maxKG: values?.maxKG,
    rateType: values?.rateType || CourierRateType.FLAT,
    charge: values?.charge,
    commission: values?.commission,
    freeHandlingCharge: values?.freeHandlingCharge || false,
  }),
  courierRateValues: (values?: Partial<ICourierDeliveryRateForm>) => ({
    ...(values?._id ? { _id: values?._id } : {}),
    carrierId: values?.carrierId,
    baseCharge: values?.baseCharge,
    baseChargeCommission: values?.baseChargeCommission,
    estimatedDeliveryTimeMin: values?.estimatedDeliveryTimeMin,
    estimatedDeliveryTimeMax: values?.estimatedDeliveryTimeMax,
    perPackageMaxWeight: values?.perPackageMaxWeight,
    validUntil: values?.validUntil || null,
    validUntilTimezone: values?.validUntilTimezone || DEFAULT_TIMEZONE,
    deliveryType: values?.deliveryType,
    isNew: values?.isNew || false,
    isActive: values?.isActive ?? true,
    restrictedGroupIds: values?.restrictedGroupIds || [],
    rateSlab:
      values?.rateSlab?.length > 0
        ? values?.rateSlab?.map((e) => CourierRateFormik.rateValues(e))
        : [CourierRateFormik.rateValues()],
  }),
  countryShippingValues: (values?: Partial<ICountryShippingRateForm>) => ({
    destinationCountry: values?.destinationCountry,
    sourceCountry: values?.sourceCountry || CountryType.NEPAL,
    isNew: values?.isNew || false,
    delivery:
      values?.delivery?.length > 0
        ? values?.delivery?.map((e) => CourierRateFormik.courierRateValues(e))
        : [],
  }),
  initialValues: (values?: Partial<ICourierRateForm>) => ({
    vendor: values?.vendor,
    benefits: [],
    activeCountryId: values?.activeCountryId || "",
    activeDeliveryTypeId: values?.activeDeliveryTypeId || "",
    mode: values?.mode,
    country:
      values?.country?.length > 0
        ? values?.country?.map((e) => CourierRateFormik.countryShippingValues(e))
        : [],
    selectedCountryIndex: values?.selectedCountryIndex || "",
    selectedDeliveryIndex: values?.selectedDeliveryIndex || "",
  }),
  validationSchema: yup.object().shape({
    vendor: yup.string().required(" "),
    sourceCountry: yup.string().required(" "),
    benefits: yup.array().of(yup.string().optional()),
    destinationCountry: yup.string().required(" "),
    delivery: yup.array().of(yup.object().shape({})),
    baseCharge: yup.number().min(0, " ").required(" "),
    baseChargeCommission: yup.number().min(0, " ").required(" "),
    perPackageMaxWeight: yup
      .number()
      .transform((value, originalValue) =>
        originalValue === "" || originalValue === null ? undefined : value
      )
      .min(0, " ")
      .required(" "),
    estimatedDeliveryTimeMin: yup
      .number()
      .transform((value, originalValue) =>
        originalValue === "" || originalValue === null ? undefined : value
      )
      .integer(" ")
      .min(0, " ")
      .optional(),
    estimatedDeliveryTimeMax: yup
      .number()
      .transform((value, originalValue) =>
        originalValue === "" || originalValue === null ? undefined : value
      )
      .integer(" ")
      .min(0, " ")
      .optional()
      .when("estimatedDeliveryTimeMin", (min, schema) => {
        const minValue = Array.isArray(min) ? min[0] : min;
        if (minValue === undefined || minValue === null) return schema;
        return schema.moreThan(minValue, " ");
      }),
    validUntil: yup
      .string()
      .nullable()
      .optional()
      .test("valid-until-not-past", " ", (value) => {
        if (!value) return true;
        return !Number.isNaN(new Date(value).getTime()) && moment(value).isSameOrAfter(moment());
      }),
    validUntilTimezone: yup.string().nullable().optional(),

    deliveryType: yup.string().required(" "),
    carrierId: yup
      .string()
      .transform((value, originalValue) =>
        originalValue === "" || originalValue === null ? undefined : value
      )
      .optional(),
    rateSlab: yup.array().of(
      yup.object().shape({
        minKG: yup.number().min(0, " ").required(" "),
        maxKG: yup.number().min(0, " ").required(" "),
        charge: yup.number().min(0, " ").required(" "),
        commission: yup.number().min(0, " ").required(" "),
        rateType: yup.string().required(" "),
      })
    ),
  }),
};

export const mapCourierRatesToPayload = (
  courierRates: ICourierRate[]
): ICountryShippingRateForm[] => {
  const shippingRateMap: Record<string, ICountryShippingRateForm> = {};

  courierRates?.forEach((rate) => {
    const destination = rate?.destinationCountry;

    if (shippingRateMap[destination]) {
      // If destination country already exists, append the new delivery option
      shippingRateMap[destination].delivery.push({
        _id: rate?._id,
        deliveryType: rate?.deliveryType,
        carrierId: rate?.carrierId,
        baseCharge: rate?.baseCharge,
        rateSlab: rate?.rateSlab,
        benefits: rate?.benefits,
        baseChargeCommission: rate?.baseChargeCommission,
        estimatedDeliveryTimeMin: rate?.estimatedDeliveryTimeMin,
        estimatedDeliveryTimeMax: rate?.estimatedDeliveryTimeMax,
        perPackageMaxWeight: rate?.perPackageMaxWeight,
        validUntil: rate?.validUntil || null,
        validUntilTimezone: rate?.validUntilTimezone || DEFAULT_TIMEZONE,
        isActive: rate?.isActive,
        restrictedGroupIds: rate?.restrictedGroupIds || [],
      });
    } else {
      // If destination country does not exist, create a new entry
      shippingRateMap[destination] = {
        destinationCountry: rate?.destinationCountry,
        sourceCountry: rate?.sourceCountry,
        delivery: [
          {
            _id: rate?._id,
            deliveryType: rate?.deliveryType,
            carrierId: rate?.carrierId,
            baseCharge: rate?.baseCharge,
            baseChargeCommission: rate?.baseChargeCommission,
            estimatedDeliveryTimeMin: rate?.estimatedDeliveryTimeMin,
            estimatedDeliveryTimeMax: rate?.estimatedDeliveryTimeMax,
            perPackageMaxWeight: rate?.perPackageMaxWeight,
            validUntil: rate?.validUntil || null,
            validUntilTimezone: rate?.validUntilTimezone || DEFAULT_TIMEZONE,
            isActive: rate?.isActive,
            rateSlab: rate?.rateSlab,
            benefits: rate?.benefits,
            restrictedGroupIds: rate?.restrictedGroupIds || [],
          },
        ],
      };
    }
  });

  // Convert the map object into an array of shipping rates
  return Object.values(shippingRateMap);
};

export const mapPayloadToCourierRates = (payload: ICourierRateForm): Partial<ICourierRate> => {
  const selectedCountry = payload?.country?.[
    payload?.selectedCountryIndex
  ] as ICountryShippingRateForm;

  const selectedDelivery = selectedCountry?.delivery?.[
    payload?.selectedDeliveryIndex
  ] as ICourierDeliveryRateForm;

  return {
    ...(selectedDelivery?._id ? { _id: selectedDelivery?._id } : {}),
    vendor: payload?.vendor,
    carrierId: selectedDelivery?.carrierId,
    sourceCountry: selectedCountry?.sourceCountry,
    destinationCountry: selectedCountry?.destinationCountry,
    baseChargeCommission: selectedDelivery?.baseChargeCommission,
    baseCharge: selectedDelivery?.baseCharge,
    estimatedDeliveryTimeMin: selectedDelivery?.estimatedDeliveryTimeMin,
    estimatedDeliveryTimeMax: selectedDelivery?.estimatedDeliveryTimeMax,
    perPackageMaxWeight: normalizeOptionalNumber(selectedDelivery?.perPackageMaxWeight),
    validUntil: selectedDelivery?.validUntil || null,
    validUntilTimezone: selectedDelivery?.validUntil
      ? selectedDelivery?.validUntilTimezone || DEFAULT_TIMEZONE
      : null,
    rateSlab: selectedDelivery?.rateSlab,
    deliveryType: selectedDelivery?.deliveryType,
    restrictedGroupIds: selectedDelivery?.restrictedGroupIds || [],
  };
};
