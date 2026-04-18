import { CountryType, ICourierRateCharge } from "interfaces";

export interface ICourierDeliveryRateForm {
  _id?: string;
  deliveryType: string;
  carrierId?: string;
  baseCharge: number;
  baseChargeCommission: number;
  estimatedDeliveryTimeMin: number;
  estimatedDeliveryTimeMax: number;
  perPackageMaxWeight: number;
  validUntil?: string | null;
  validUntilTimezone?: string | null;
  isNew?: boolean;
  isActive?: boolean;
  benefits?: string[];
  rateSlab: ICourierRateCharge[];
  restrictedGroupIds?: string[];
}

export interface ICountryShippingRateForm {
  destinationCountry: CountryType;
  sourceCountry: CountryType;
  isNew?: boolean;
  delivery: ICourierDeliveryRateForm[];
}
export interface ICourierRateForm {
  vendor: string;
  benefits: string[];
  selectedCountryIndex: string;
  selectedDeliveryIndex: string;
  activeCountryId?: string;
  activeDeliveryTypeId?: string;
  mode?: "create" | "update" | "view";
  country: ICountryShippingRateForm[];
}
