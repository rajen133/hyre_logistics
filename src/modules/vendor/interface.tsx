import { CountryType, ICourierRateCharge } from "interfaces";

export interface ICourierDeliveryRateForm {
  deliveryType: string;
  baseCharge: number;
  isNew?: boolean;
  rateSlab: ICourierRateCharge[];
}

export interface ICountryShippingRateForm {
  destinationCountry: CountryType;
  sourceCountry: CountryType;
  isNew?: boolean;
  delivery: ICourierDeliveryRateForm[];
}
export interface ICourierRateForm {
  vendor: string;
  country: ICountryShippingRateForm[];
}
