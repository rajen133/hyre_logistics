import {
  CountryType,
  IBadge,
  IDeliveryType,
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
