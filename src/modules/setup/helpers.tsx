import {
  CouponDiscountTypeEnum,
  IAdminUser,
  CarrierInterface,
  IBadge,
  ICommodity,
  ICoupon,
  IDeliveryType,
  ISetting,
  IUserFormValues,
  ServiceEnum,
} from "interfaces";
import * as yup from "yup";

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
export const SettingForm = {
  initialValue: (values?: Partial<ISetting>) => {
    return {
      systemOn: values?.systemOn,
      packageAlertNotification: {
        enabled: values?.packageAlertNotification?.enabled,
        slackWebhookUrl: values?.packageAlertNotification?.slackWebhookUrl,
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
    _id: user._id,
    name: {
      first: user.name?.first ?? "",
      last: user.name?.last ?? "",
    },
    email: user.email ?? "",
    role: user.role?._id ?? "",
  };
};

export const UserFormik = {
  initialValue: (values?: Partial<IUserFormValues>) => {
    return {
      ...(values?._id ? { _id: values?._id } : {}),
      name: {
        first: values?.name?.first ?? "",
        last: values?.name?.last ?? "",
      },
      email: values?.email || "",
      role: values?.role ?? "",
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
