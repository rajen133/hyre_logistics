import {
  CouponDiscountTypeEnum,
  CouponPurposeEnum,
  IAdminUser,
  CarrierInterface,
  IBadge,
  ICommodity,
  ICoupon,
  IDeliveryLocation,
  DeliveryLocationTypeEnum,
  IDeliveryType,
  ISetting,
  IUserFormValues,
  ServiceEnum,
} from "interfaces";
import moment from "moment";
import * as yup from "yup";

export const normalizeCouponDateRange = <T extends { validFrom?: unknown; validUntil?: unknown }>(
  values: T
): T => {
  const nextValues = { ...values };

  if (nextValues.validFrom) {
    nextValues.validFrom = moment(nextValues.validFrom as moment.MomentInput).format(
      "YYYY-MM-DD"
    ) as T["validFrom"];
  }

  if (nextValues.validUntil) {
    nextValues.validUntil = moment(nextValues.validUntil as moment.MomentInput).format(
      "YYYY-MM-DD"
    ) as T["validUntil"];
  }

  return nextValues;
};

export const normalizeCouponPayload = <
  T extends {
    _id?: unknown;
    validFrom?: unknown;
    validUntil?: unknown;
    purpose?: unknown;
    service?: unknown;
    vendor?: unknown;
    forAllVendorUnderService?: unknown;
    courierOffer?: {
      courierRateIds?: unknown;
      excludeHandlingCharge?: unknown;
    } | null;
  },
>(
  values: T
): T => {
  const nextValues = normalizeCouponDateRange(values);
  if (nextValues._id) {
    delete (nextValues as T & { purpose?: unknown }).purpose;
  }
  const vendorIds = Array.isArray(nextValues.vendor) ? nextValues.vendor.filter(Boolean) : [];
  const hasSingleVendorScope =
    !Boolean(nextValues.forAllVendorUnderService) && vendorIds.length === 1;
  const courierRateIds = (
    hasSingleVendorScope && Array.isArray(nextValues.courierOffer?.courierRateIds)
      ? nextValues.courierOffer?.courierRateIds.filter(Boolean)
      : []
  ) as unknown[];
  const excludeHandlingCharge = Boolean(nextValues.courierOffer?.excludeHandlingCharge);

  if (nextValues.service !== ServiceEnum.HYRE_CARGO) {
    delete (nextValues as T & { courierOffer?: unknown }).courierOffer;
    return nextValues;
  }

  if (!courierRateIds.length && !excludeHandlingCharge) {
    delete (nextValues as T & { courierOffer?: unknown }).courierOffer;
    return nextValues;
  }

  nextValues.courierOffer = {
    courierRateIds,
    excludeHandlingCharge,
  } as T["courierOffer"];

  return nextValues;
};

export const DeliveryTypeFormik = {
  initialValue: (values?: Partial<IDeliveryType>) => {
    return {
      ...(values?._id ? { _id: values?._id } : {}),
      name: values?.name || "",
      description: values?.description || "",
      icon: values?.icon || "",
      benefits: values?.benefits || [""],
    };
  },
  validationSchema: yup.object().shape({
    name: yup.string().required(" "),
    description: yup.string().required(" "),
    icon: yup.string(),
    benefits: yup.array().of(yup.string()),
  }),
};
export const CommodityFormik = {
  initialValue: (values?: Partial<ICommodity>) => {
    return {
      ...(values?._id ? { _id: values?._id } : {}),
      name: values?.name,
      description: values?.description,
      tags: values?.tags || [],
      isFragile: values?.isFragile || false,
      parent: values?.parent,
    };
  },
  validationSchema: yup.object().shape({
    name: yup.string().required(" "),
  }),
};
export const DeliveryLocationFormik = {
  initialValue: (values?: Partial<IDeliveryLocation>) => {
    return {
      ...(values?._id ? { _id: values?._id } : {}),
      name:
        values?.nodeType === DeliveryLocationTypeEnum.COUNTRY
          ? values?.country || values?.name || ""
          : values?.name || "",
      description: values?.description || "",
      parent:
        typeof values?.parent === "object" ? values?.parent?._id : values?.parent ?? undefined,
      country:
        values?.country ||
        (values?.resolvedHierarchy?.country?.country ??
          values?.resolvedHierarchy?.country?.name ??
          undefined),
      nodeType: values?.nodeType || DeliveryLocationTypeEnum.COUNTRY,
      polygonJson: "",
    };
  },
  validationSchema: yup.object().shape({
    nodeType: yup
      .mixed<DeliveryLocationTypeEnum>()
      .oneOf(Object.values(DeliveryLocationTypeEnum))
      .required(" "),
    country: yup.string().when("nodeType", {
      is: DeliveryLocationTypeEnum.COUNTRY,
      then: (schema) => schema.required(" "),
      otherwise: (schema) => schema.optional(),
    }),
    parent: yup.string().when("nodeType", {
      is: (value: DeliveryLocationTypeEnum) => value !== DeliveryLocationTypeEnum.COUNTRY,
      then: (schema) => schema.required(" "),
      otherwise: (schema) => schema.optional(),
    }),
    name: yup.string().when("nodeType", {
      is: (value: DeliveryLocationTypeEnum) => value !== DeliveryLocationTypeEnum.COUNTRY,
      then: (schema) => schema.required(" "),
      otherwise: (schema) => schema.optional(),
    }),
    polygonJson: yup
      .string()
      .test("polygon-json", "Polygon JSON must be a valid GeoJSON Polygon object", (value) => {
        if (!value?.trim()) return true;
        try {
          const parsed = JSON.parse(value);
          return parsed?.type === "Polygon" && Array.isArray(parsed?.coordinates);
        } catch {
          return false;
        }
      }),
  }),
};
export const SettingForm = {
  initialValue: (values?: Partial<ISetting>) => {
    return {
      systemOn: values?.systemOn,
      packageAlertNotification: {
        enabled: values?.packageAlertNotification?.enabled,
        slackWebhookUrl: values?.packageAlertNotification?.slackWebhookUrl,
      },
      contactNotification: {
        recipientEmails: Array.isArray(values?.contactNotification?.recipientEmails)
          ? values?.contactNotification?.recipientEmails.join(", ")
          : values?.contactNotification?.recipientEmails || "",
        slackWebhookUrl: values?.contactNotification?.slackWebhookUrl || "",
      },
      sms: {
        shallSMSSendToCustomer: values?.sms?.shallSMSSendToCustomer,
        shallSMSSendToVendor: values?.sms?.shallSMSSendToVendor,
      },
      kyc: {
        phoneNumberVerificationMandatory: values?.kyc?.phoneNumberVerificationMandatory ?? true,
      },
      referral: {
        isActivated: values?.referral?.isActivated,
        isUnlimited: values?.referral?.isUnlimited,
        referredPoint: values?.referral?.referredPoint,
        referrerPoint: values?.referral?.referrerPoint,
      },
      esewa: {
        productKey: values?.esewa?.productKey,
        secretKey: values?.esewa?.secretKey,
      },
      aws: {
        key: values?.aws?.key,
        region: values?.aws?.region,
        secret: values?.aws?.secret,
        s3: {
          region: values?.aws?.s3?.region,
          storageBucket: values?.aws?.s3?.storageBucket,
        },
        ses: {
          otpEmailAddress: values?.aws?.ses?.otpEmailAddress,
          region: values?.aws?.ses?.region,
          systemEmailAddress: values?.aws?.ses?.systemEmailAddress,
        },
      },
      socialMedia: {
        email: {
          email: values?.socialMedia?.email?.email,
        },
        google: {
          clientSecret: values?.socialMedia?.google?.clientSecret,
          clientID: values?.socialMedia?.google?.clientID,
        },
        twitter: {
          bearerToken: values?.socialMedia?.twitter?.bearerToken,
          clientID: values?.socialMedia?.twitter?.clientID,
          clientSecret: values?.socialMedia?.twitter?.clientSecret,
        },
      },
    };
  },
  validationSchema: yup.object().shape({}),
};
export const BadgeFormik = {
  initialValue: (values?: Partial<IBadge>) => {
    return {
      ...(values?._id ? { _id: values?._id } : {}),
      name: values?.name || "",
      description: values?.description || "",
      icon: values?.icon || "",
      benchmark: values?.benchmark || [""],
    };
  },
  validationSchema: yup.object().shape({
    name: yup.string().required(" "),
    description: yup.string().required(" "),
    icon: yup.string(),
    benchmark: yup.array().of(yup.string()),
  }),
};
export const CouponFormik = {
  initialValue: (values?: Partial<ICoupon>) => {
    return {
      ...(values?._id ? { _id: values?._id } : {}),
      title: values?.title,
      code: values?.code,
      purpose: values?.purpose || CouponPurposeEnum.GENERAL_PURPOSE,
      vendor: values?.vendor?.map((each) => each._id) || [],
      sourceCountry: values?.sourceCountry,
      destinationCountry: values?.destinationCountry,
      deliveryType: values?.deliveryType || [],
      selectAllDeliveryType: values?.selectAllDeliveryType || false,
      carrier: values?.carrier || [],
      selectAllCarrier: values?.selectAllCarrier || false,
      courierOffer: {
        courierRateIds: values?.courierOffer?.courierRateIds || [],
        excludeHandlingCharge: values?.courierOffer?.excludeHandlingCharge ?? false,
      },
      forAllVendorUnderService: values?.forAllVendorUnderService || false,
      discountFromVendor: values?.discountFromVendor || false,
      service: values?.service || ServiceEnum.HYRE_CARGO,
      validFrom: values?.validFrom,
      validUntil: values?.validUntil,
      totalQuantity: values?.totalQuantity,
      discount: values?.discount,
      discountType: values?.discountType || CouponDiscountTypeEnum.FLAT,
      perCustomerUsage: values?.perCustomerUsage || 1,
      condition: {
        minimumSpendCondition: values?.condition?.minimumSpendCondition || 0, // only applicable if customer spend minimum X
        onlyOnFirstOrder: values?.condition?.onlyOnFirstOrder || false, // only applicable if the customer applied for the first order
      },
    };
  },
  validationSchema: yup.object().shape({
    title: yup.string().required(" "),
    code: yup.string().required(" "),
    purpose: yup.mixed<CouponPurposeEnum>().when("_id", {
      is: (id: unknown) => !id,
      then: (schema) =>
        schema
          .oneOf([CouponPurposeEnum.GENERAL_PURPOSE, CouponPurposeEnum.SPECIFIC_PURPOSE])
          .required(" "),
      otherwise: (schema) => schema.optional(),
    }),
    vendor: yup.array().when("forAllVendorUnderService", {
      is: false,
      then: (schema) => schema.of(yup.string().required(" ")).min(1, " ").required(" "),
      otherwise: (schema) => schema.optional(),
    }),
    validFrom: yup.string().required(" "),
    validUntil: yup.string().required(" "),
    totalQuantity: yup.number().min(0, "").required(" "),
    discountType: yup
      .mixed<CouponDiscountTypeEnum>()
      .oneOf([CouponDiscountTypeEnum.FLAT, CouponDiscountTypeEnum.PERCENTAGE])
      .required(" "),
    discount: yup
      .number()
      .transform((value: number | null | undefined, originalValue: unknown) =>
        originalValue === "" ? null : value
      )
      .typeError("Discount must be a number")
      .required("Discount is required")
      .test("discount-range", function validateDiscountRange(value) {
        const parent = this.parent as { discountType?: CouponDiscountTypeEnum };
        const discountType = parent.discountType;
        if (value == null) return true;
        if (discountType === CouponDiscountTypeEnum.PERCENTAGE) {
          if (value < 1) {
            return this.createError({ message: "Must be at least 1%" });
          }
          if (value > 100) {
            return this.createError({ message: "Cannot exceed 100%" });
          }
          return true;
        }
        if (value < 1) {
          return this.createError({ message: "Minimum discount is 1" });
        }
        return true;
      }),
    perCustomerUsage: yup.number().min(1, "").required(" "),
    condition: yup.object({
      minimumSpendCondition: yup.number().optional().min(0, " ").typeError(" "),
    }),
  }),
};

export const CarrierFormik = {
  initialValue: (values?: Partial<CarrierInterface>) => {
    return {
      ...(values?._id ? { _id: values?._id } : {}),
      name: values?.name || "",
      description: values?.description || "",
      logo: values?.logo || "",
    };
  },
  validationSchema: yup.object().shape({
    name: yup.string().required(" "),
    description: yup.string(),
    logo: yup.string(),
  }),
};

export const mapAdminUserToForm = (user?: IAdminUser): Partial<IUserFormValues> => {
  if (!user) return {};

  return {
    _id: user.customer?._id ?? user._id,
    workspaceID: user.customer?._id ? user._id : undefined,
    name: {
      first: user.customer?.name?.first ?? user.name?.first ?? "",
      last: user.customer?.name?.last ?? user.name?.last ?? "",
    },
    email: user.customer?.email ?? user.email ?? "",
    role: user.role?._id ?? "",
    userType: user.userType ?? user.role?.userType,
  };
};

export const UserFormik = {
  initialValue: (values?: Partial<IUserFormValues>) => {
    return {
      ...(values?._id ? { _id: values?._id } : {}),
      ...(values?.workspaceID ? { workspaceID: values.workspaceID } : {}),
      name: {
        first: values?.name?.first ?? "",
        last: values?.name?.last ?? "",
      },
      email: values?.email || "",
      role: values?.role ?? "",
      ...(values?.userType ? { userType: values.userType } : {}),
    };
  },
  validationSchema: yup.object().shape({
    name: yup.object().shape({
      first: yup.string().required(" ").max(20, "First name must be at most 30 characters"),
      last: yup.string().required(" ").max(20, "Last name must be at most 20 characters"),
    }),
    email: yup.string().required(" ").max(60, "Email must be at most 60 characters"),
    role: yup.string().required(" "),
  }),
};
