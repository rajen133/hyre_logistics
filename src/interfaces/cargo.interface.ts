import { IAuditMetadata } from "./utils.interface";
import { CountryType } from "./enum.interface";
import { IAddress } from "./user.interface";

export interface IDeliveryType extends IAuditMetadata {
  _id: string;
  name: string;
  description?: string;
  icon?: string;
  benefits?: string[];
}
export interface IBadge extends IAuditMetadata {
  _id: string;
  name: string;
  description: string;
  icon?: string;
  benchmark?: string[];
}

export interface IVendor extends IAuditMetadata {
  vendorID?: string; //
  pan: {
    number: string;
    image: string;
    isVatRegistered: boolean;
    remarks: string;
  };
  ocr: {
    number: string;
    image: string;
    remarks: string;
  };
  ward: {
    number: string;
    image: string;
    remarks: string;
  };
  contract: {
    document: string;
    description: string;
  };
  address?: IAddress;
  isFeatured?: boolean;
  _id: string;
  service: "HYRE_CARGO";
  vendorType: "vendor:international_cargo";
  displayPicture: string;
  name: string;
  legalName: string;
  logo: string;
  website: string;
  primaryEmail: string;
  phone: string;
  secondaryPhone: string;
  badge: IBadge;
  kycStatus: "VERIFIED";
  taxClearance: string[];
}

export enum CourierRateType {
  "FLAT" = "FLAT",
  "PER_KG" = "PER_KG",
}
export interface ICourierRateCharge {
  minKG: number;
  maxKG: number;
  rateType: CourierRateType;
  charge: number;
  _id?: string;
  commission?: number;
}
export interface ICourierRate extends IAuditMetadata {
  _id: string;
  vendor: string;
  deliveryType: string;
  sourceCountry: CountryType;
  destinationCountry: CountryType;
  baseCharge: number;
  baseChargeCommission: number;
  isDox?: boolean;
  rateSlab: ICourierRateCharge[];
}

export interface ICommodity {
  _id: string;
  parent: string;
  name: string;
  description?: string;
  tags: string[];
  isFragile: boolean;
  isSeed: boolean;
  child: ICommodity[];
  position: number;
  isDox?: boolean;
}
