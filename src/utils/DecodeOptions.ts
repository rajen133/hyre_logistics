import {
  CountryType,
  IBadge,
  ICommodity,
  IConsignee,
  ICourierRateCharge,
  IDeliveryType,
  IPaginateData,
  ISelectOption,
  IVendor,
} from "interfaces";

export const getVendorOptions = (options: IVendor[]): ISelectOption[] => {
  return options?.map((e) => {
    return {
      label: e?.name,
      value: e?._id,
    };
  });
};
export const getBadgeOptions = (options: IBadge[]): ISelectOption[] => {
  return options?.map((e) => {
    return {
      label: e?.name,
      value: e?._id,
    };
  });
};
export const getDeliveryTypeOptions = (
  options: IDeliveryType[],
): ISelectOption[] => {
  return options?.map((e) => {
    return {
      label: e?.name,
      value: e?._id,
    };
  });
};

export const getCountryOptions = (): ISelectOption[] => {
  return Object.keys(CountryType).map((key) => ({
    label: key.replace(/_/g, " "), // Convert underscores to spaces for better readability
    value: CountryType[key as keyof typeof CountryType],
  }));
};
export const getCommodityOptions = (
  commodity: ICommodity[],
): ISelectOption[] => {
  // TODO: implement child
  return commodity?.map((e) => {
    return {
      label: e?.name,
      value: e?._id,
    };
  });
};
export const getConsigneeOptions = (
  data: IPaginateData<IConsignee>,
): ISelectOption[] => {
  return data?.docs?.map((e) => {
    return {
      label: e?.name,
      value: e?._id,
    };
  });
};
export const getWeightRangeOptions = (): ISelectOption[] => {
  return [
    { label: "Up to 0.5 kg", value: 0.5 },
    { label: "Up to 1 kg", value: 1 },
    { label: "Up to 2 kg", value: 2 },
    { label: "Up to 3 kg", value: 3 },
    { label: "Up to 5 kg", value: 5 },
    { label: "Up to 10 kg", value: 10 },
    { label: "Up to 15 kg", value: 15 },
    { label: "Up to 20 kg", value: 20 },
    { label: "Up to 25 kg", value: 25 },
    { label: "Up to 30 kg", value: 30 },
    { label: "Up to 40 kg", value: 40 },
    { label: "Up to 50 kg", value: 50 },
    { label: "Up to 60 kg", value: 60 },
    { label: "Up to 70 kg", value: 70 },
    { label: "Up to 100 kg", value: 100 },
  ];
};
