import {
  IFreightCharge,
  IOrderItems,
  IPackageCharge,
  IPackageInvoice,
  IShipper,
} from "./orders.interface";
import { CarrierInterface } from "./carrier.interface";
import { IConsignee, IUser } from "./user.interface";
import { ICourierRate, IDeliveryType, IVendor } from "./cargo.interface";
import { CountryType, PackageStatusEnum, MediaTypeEnum } from "./enum.interface";
import { FITTab } from "constant";

export interface IActivityTimeline {
  status: PackageStatusEnum;
  previousStatus?: PackageStatusEnum;
  actionBy: IUser;
  isVendor: boolean;
  actionAt: Date;
  remarks: string;
  location: string;
  disclaimer: string;
  images: string[];
  _id: string;
  timelineDate: Date;
  isActive: boolean;
  hasRolledBack: boolean;
}
export interface IPickupAgent {
  vendor?: IVendor;
  name: string;
  remarks: string;
  email: string;
  phone: string;
}
export interface IOrder {
  _id: string;
  activity: string;
  rateID?:
    | string
    | (Partial<ICourierRate> & {
        _id?: string;
        carrierId?: string | CarrierInterface | null;
        deliveryType?: string | IDeliveryType | null;
      });
  pickupTimeSlot?: string;
  shipper: Partial<IShipper>;
  consignee: IConsignee;
  pickupAgent: IPickupAgent;
  payment: Partial<IFreightCharge>;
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
  status: PackageStatusEnum;
  timeline: IActivityTimeline[];
  timelineLog: IActivityTimeline[];
  invoice: IPackageInvoice;
  isFIT: boolean;
  media?: {
    mediaType: MediaTypeEnum;
    documents: string[];
    remarks: string;
  }[];
  isDelivered: boolean;
  isReturned: boolean;
  isCancelled: boolean;
  isDeleted: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;

  // report
  charges: IPackageCharge[];

  // added fields for invoice and waybill
  bookedDate: Date;
  isDox: boolean;
  trackingID?: string;
  forwardingNumber?: string;
  forwardingLink?: string;
  serviceProvider?: string; // like DHL - DHL EXPRESS-EX LHR
  carrier?: string | CarrierInterface;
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

export interface IDeliveryDaysLabel {
  min: number | null;
  max: number | null;
}

export interface FITTabProps {
  activeTab?: FITTab;
  setActiveTab?: (tab: FITTab) => void;
  isEdit?: boolean;
}
