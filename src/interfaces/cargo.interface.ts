import { IAuditMetadata } from "./utils.interface";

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
