import { IAuditMetadata } from "./utils.interface";

export enum ServiceEnum {
  HYRE = "HYRE",
  HYRE_CARGO = "HYRE_CARGO",
}
export interface ICoupon extends IAuditMetadata {
  _id: string;
  code: string;
  vendor: string[];
  forAllVendorUnderService: boolean;
  service: ServiceEnum;
  validFrom: Date;
  validUntil: Date;
  totalQuantity: number;
  availableQuantity: number;
  discountPrice: number;
  perCustomerUsage: number;
  condition: {
    minimumSpendCondition: number; // only applicable if customer spend minimum X
    onlyOnFirstOrder: boolean; // only applicable if the customer applied for the first order
  };
}
