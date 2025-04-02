import {
  IFreightCharge,
  IOrderItems,
  IPackageInvoice,
  IShipper,
} from "./orders.interface";
import { IConsignee, IUser } from "./user.interface";
import { IDeliveryType, IVendor } from "./cargo.interface";
import { CountryType, PackageStatusEnum } from "./enum.interface";

export interface IActivityTimeline {
  status: PackageStatusEnum;
  actionBy: IUser;
  isVendor: boolean;
  actionAt: Date;
  remarks: string;
  location: string;
  disclaimer: string;
  images: string[];
  _id: string;
}

export interface IOrder {
  pickupTimeSlot?: string;
  shipper: IShipper;
  consignee: IConsignee;
  pickupAgent: {
    name: string;
    remarks: string;
    email: string;
    phone: string;
  };
  payment: Partial<IFreightCharge>;
  _id: string;
  customer: IUser;
  vendor: IVendor;
  deliveryType: IDeliveryType;
  sourceCountry: CountryType;
  destinationCountry: CountryType;
  wayBillNumber: string;
  prefixCode: string;
  serialNumber: number;
  isFreightFinal: boolean;
  isSelfDrop: boolean;
  itemsCustomer: IOrderItems[];
  itemsVendor: IOrderItems[];
  totalChargeableWeight: number;
  specialInstructionByCustomer: string;
  bookedDate: Date;
  status: PackageStatusEnum;
  timeline: IActivityTimeline[];
  invoice: IPackageInvoice;
  isFIT: boolean;
  isDox: boolean;
  isDelivered: boolean;
  isReturned: boolean;
  isCancelled: boolean;
  isDeleted: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;

  // added fields for invoice and waybill
  trackingID?: string;
  forwardingNumber?: string;
  serviceProvider?: string; // like DHL - DHL EXPRESS-EX LHR
  carrier?: string;
}

export interface IActivity {
  courier: {
    order: IOrder;
  };
  _id: string;
  customer: IUser;
  service: "HYRE_CARGO";
  activityID: string;
  vendor: IVendor;
  totalAmount: number;
  isDeleted: boolean;
  isActive: boolean;
  updatedAt: Date;
}
