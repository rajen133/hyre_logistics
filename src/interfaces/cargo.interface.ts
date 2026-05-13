import { IAuditMetadata, IPaginateData } from "./utils.interface";
import { CountryType, DeliveryLocationTypeEnum, KycStatusEnum } from "./enum.interface";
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

export enum ServiceEnum {
  HYRE = "HYRE",
  HYRE_CARGO = "HYRE_CARGO",
  HYRE_DOMESTIC_LOGISTIC = "HYRE_DOMESTIC_LOGISTIC",
}
export enum VendorUserTypeEnum {
  INTERNATIONAL_CARGO_VENDOR = "vendor:international_cargo",
  DOMESTIC_LOGISTIC_VENDOR = "vendor:domestic_logistic",
}

export interface IGeoJsonPolygon {
  type: "Polygon";
  coordinates: number[][][];
}

export interface IDeliveryLocationHierarchyNode {
  _id: string;
  parent?: string | null;
  name: string;
  nodeType: DeliveryLocationTypeEnum;
  country?: CountryType;
  isActive: boolean;
}

export interface IDeliveryLocation extends IAuditMetadata {
  _id: string;
  name: string;
  description?: string;
  parent?: string | IDeliveryLocation | null;
  country?: CountryType;
  nodeType: DeliveryLocationTypeEnum;
  polygonRef?: string | null;
  hasPolygon?: boolean;
  childCount?: number;
  position: number;
  isSelectable?: boolean;
  resolvedHierarchy?: {
    country?: IDeliveryLocationHierarchyNode | null;
    region?: IDeliveryLocationHierarchyNode | null;
    subZone?: IDeliveryLocationHierarchyNode | null;
  };
}

export interface IRatePriorityServiceRegionZone {
  _id: string;
  name: string;
  nodeType: DeliveryLocationTypeEnum.SUB_ZONE;
}

export interface IRatePriorityServiceRegionGroup {
  _id: string;
  name: string;
  nodeType: DeliveryLocationTypeEnum.REGION;
  zones: IRatePriorityServiceRegionZone[];
}

export interface IServiceAreaVendorBlocker {
  _id: string;
  name: string;
  legalName: string;
  primaryEmail: string;
  serviceArea?: string;
}

export interface IDeliveryLocationActionPreview {
  locationID: string;
  locationName: string;
  action: "archive" | "delete";
  vendorCount: number;
  vendors: IServiceAreaVendorBlocker[];
  childCount: number;
  canProceed: boolean;
}

export interface IVendor extends IAuditMetadata {
  vendorID?: string; //
  slug?: string;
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
  service: ServiceEnum;
  vendorType: VendorUserTypeEnum;
  displayPicture: string;
  name: string;
  legalName: string;
  logo: string;
  website: string;
  primaryEmail: string;
  phone: string;
  secondaryPhone: string;
  badge: IBadge;
  serviceArea?: string;
  resolvedServiceAreaHierarchy?: IDeliveryLocation["resolvedHierarchy"];
  kycStatus: KycStatusEnum;
  taxClearance: string[];
}

export interface IRatePriorityVendor {
  vendor: string | IVendor;
  priority: number;
}

export interface IRatePriority extends IAuditMetadata {
  _id: string;
  serviceArea?: string | IDeliveryLocation | null;
  sourceCountry: CountryType;
  destinationCountry: CountryType;
  vendors: IRatePriorityVendor[];
  isDeleted?: boolean;
}

export interface IRatePrioritySummary {
  _id: string;
  sourceCountry: CountryType;
  destinationCountry: CountryType;
  serviceArea?: {
    _id: string;
    name: string;
  } | null;
  vendorCount: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export type IRatePrioritySummaryPaginated = IPaginateData<IRatePrioritySummary>;

export enum CourierRateType {
  "FLAT" = "FLAT",
  "PER_KG" = "PER_KG",
}
export interface ICourierRateCharge {
  freeHandlingCharge: boolean;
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
  carrierId?: string;
  deliveryType: string;
  sourceCountry: CountryType;
  destinationCountry: CountryType;
  baseCharge: number;
  baseChargeCommission: number;
  estimatedDeliveryTimeMin: number;
  estimatedDeliveryTimeMax: number;
  perPackageMaxWeight: number;
  validUntil?: string | null;
  validUntilTimezone?: string | null;
  isDox?: boolean;
  rateSlab: ICourierRateCharge[];
  benefits: string[];
  restrictedGroupIds?: string[];
}

export interface ICommodity extends IAuditMetadata {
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
  temporary?: boolean;
}
