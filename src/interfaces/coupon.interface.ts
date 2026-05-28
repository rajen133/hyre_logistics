import { IAuditMetadata } from "./utils.interface";
import { IVendor, ServiceEnum, IDeliveryType } from "./cargo.interface";
import { CountryType } from "./enum.interface";

export enum CouponDiscountTypeEnum {
  FLAT = "FLAT",
  PERCENTAGE = "PERCENTAGE",
}

export enum CouponStatusEnum {
  ACTIVE = "active",
  ARCHIVED = "archived",
  EXPIRED = "expired",
}

export enum CouponPurposeEnum {
  GENERAL_PURPOSE = "GENERAL_PURPOSE",
  SPECIFIC_PURPOSE = "SPECIFIC_PURPOSE",
}

export interface ICoupon extends IAuditMetadata {
  _id: string;
  title: string;
  code: string;
  purpose?: CouponPurposeEnum;
  vendor: IVendor[];
  sourceCountry: CountryType;
  destinationCountry: CountryType;
  deliveryType: IDeliveryType;
  selectAllDeliveryType: boolean;
  carrier: string;
  selectAllCarrier: boolean;
  handlingCharge: boolean;
  courierOffer: { courierRateIds: string[]; excludeHandlingCharge: boolean };
  forAllVendorUnderService: boolean;
  service: ServiceEnum;
  validFrom: Date;
  validUntil: Date;
  totalQuantity: number;
  availableQuantity: number;
  discount: number;
  perCustomerUsage: number;
  discountFromVendor: boolean; // vendor will liable if true else Hyre will burn the cash
  discountType: CouponDiscountTypeEnum;
  condition: {
    minimumSpendCondition: number; // only applicable if customer spend minimum X
    onlyOnFirstOrder: boolean; // only applicable if the customer applied for the first order
  };
  isExpired: boolean;
  status: CouponStatusEnum;
}

export type ICarrier = {
  id: string;
  name: string;
  price: string;
  courierRateId: string;
  baseCharge: number;
};
