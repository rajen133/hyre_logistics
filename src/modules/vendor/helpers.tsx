import {
  CountryType,
  CourierRateType,
  ICourierRate,
  ICourierRateCharge,
  IVendor,
} from "interfaces";
import * as yup from "yup";
import {
  ICountryShippingRateForm,
  ICourierDeliveryRateForm,
  ICourierRateForm,
} from "./interface";

export const VendorFormik = {
  initialValue: (values?: Partial<IVendor>) => {
    return {
      ...(values?._id ? { _id: values?._id } : {}),
      name: values?.name || "",
      service: "HYRE_CARGO",
      vendorType: "vendor:international_cargo",
      displayPicture: values?.displayPicture,
      legalName: values?.legalName,
      logo: values?.logo,
      website: values?.website,
      primaryEmail: values?.primaryEmail,
      phone: values?.phone,
      secondaryPhone: values?.secondaryPhone,
      badge: values?.badge,
      pan: {
        number: values?.pan?.number,
        image: values?.pan?.image || "uploads/display_picture_1707306000.png", //TODO: remove
        isVatRegistered: values?.pan?.isVatRegistered || false,
        remarks: values?.pan?.remarks,
      },
      ocr: {
        number: values?.ocr?.number,
        image: values?.ocr?.image || "uploads/display_picture_1707306000.png", //TODO: remove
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
    };
  },
  validationSchema: yup.object().shape({
    name: yup.string().required(" "),
    legalName: yup.string().required(" "),
    primaryEmail: yup.string().email().required(" "),
    phone: yup.string().required(""),
  }),
};

export const CourierRateFormik = {
  rateValues: (values?: Partial<ICourierRateCharge>) => ({
    ...(values?._id ? { _id: values?._id } : {}),
    minKG: values?.minKG,
    maxKG: values?.maxKG,
    rateType: values?.rateType || CourierRateType.FLAT,
    charge: values?.charge,
  }),
  courierRateValues: (values?: Partial<ICourierDeliveryRateForm>) => ({
    baseCharge: values?.baseCharge,
    deliveryType: values?.deliveryType,
    isNew: values?.isNew || false,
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
    country:
      values?.country?.length > 0
        ? values?.country?.map((e) =>
            CourierRateFormik.countryShippingValues(e),
          )
        : [],
  }),
};

export const mapCourierRatesToPayload = (
  courierRates: ICourierRate[],
): ICountryShippingRateForm[] => {
  let shippingRateMap: Record<string, ICountryShippingRateForm> = {};

  courierRates?.forEach((rate) => {
    const destination = rate?.destinationCountry;

    if (shippingRateMap[destination]) {
      // If destination country already exists, append the new delivery option
      shippingRateMap[destination].delivery.push({
        deliveryType: rate?.deliveryType,
        baseCharge: rate?.baseCharge,
        rateSlab: rate?.rateSlab,
      });
    } else {
      // If destination country does not exist, create a new entry
      shippingRateMap[destination] = {
        destinationCountry: rate?.destinationCountry,
        sourceCountry: rate?.sourceCountry,
        delivery: [
          {
            deliveryType: rate?.deliveryType,
            baseCharge: rate?.baseCharge,
            rateSlab: rate?.rateSlab,
          },
        ],
      };
    }
  });

  // Convert the map object into an array of shipping rates
  return Object.values(shippingRateMap);
};
