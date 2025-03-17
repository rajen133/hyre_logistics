import { CountryType, PackageStatusEnum } from "./enum.interface";
import {
  ICommodity,
  ICourierRateCharge,
  IDeliveryType,
  IVendor,
} from "./cargo.interface";
import { IConsignee } from "./user.interface";

export interface IOrderItems {
  commodity: ICommodity[];
  description: string;
  length: number;
  breadth: number;
  height: number;
  weight: number;

  isHandleWithCare?: false; // TODO: implement this
  quantityInBox?: number;

  serialNumber?: number;
  volumetricWeight?: number;
  chargeableWeight?: number;
  photo: string[]; // TODO: add this
  remarks: string; // TODO: add this
  _id: string;
  comments: string[]; // TODO: add this
}

export interface IShipper {
  phone: string;
  name: string;
  address: string;
  email: string;
  landmark: string;
}
export interface IUserPackageOrderPayload {
  vendor?: string;
  weight?: number;
  deliveryType: string;
  sourceCountry: CountryType;
  destinationCountry: CountryType;
  isSelfDrop: boolean;
  pickupTimeSlot: Date;
  consignee: IConsignee;
  itemsCustomer: IOrderItems[];
  itemsVendor?: IOrderItems[];
  shipper: IShipper;
  specialInstructionByCustomer: string;

  tempPackageItem: IOrderItems; // store the value on adding package
}

export interface IBiddingDeliveryOptions {
  deliveryType: IDeliveryType;
  rateSlab: ICourierRateCharge;
  baseCharge: number;
  freightCharge: number;
  totalCharge: number;
}

export interface IBidding {
  vendor: IVendor;
  distanceInLabel: number;
  currentAverageRating: number;
  totalRating: number;
  deliveryOptions: IBiddingDeliveryOptions;
  minCharge: number;
}

export interface IFreightCharge {
  rate?: {
    _id: string;
    vendor: string;
    deliveryType: string;
    sourceCountry: CountryType;
    destinationCountry: CountryType;
    baseCharge: number;
    rateSlab: ICourierRateCharge[];
    isDeleted: boolean;
    isActive: boolean;
  };
  slab?: ICourierRateCharge;
  fitCharge: number;
  totalPackages: number;
  baseCharge: number;
  freightCharge: number;
  totalFreightCharge: number;
  commission: {
    totalBaseCharge: number;
    commissionOnWeight: number;
    totalCommission: number;
  };
  hyrePayment: number;
  vendorPayment: number;
  hasPaid: boolean;
  proofOfReceipt: any[];
  orderAmount: number;
  remarks: string;
  advanceSettlement: number;
}

export const VALID_STATUS_TRANSITIONS: Record<
  PackageStatusEnum,
  { order: number }
> = {
  // Initial Inquiry & Order
  [PackageStatusEnum.SHIPMENT_QUERY]: {
    order: 1,
  },
  [PackageStatusEnum.SHIPMENT_ORDERED]: {
    order: 2,
  },

  // Acceptance and Booking
  [PackageStatusEnum.SHIPMENT_ACCEPTED_HYRE]: {
    order: 5,
  },
  [PackageStatusEnum.SHIPMENT_ACCEPTED_VENDOR]: {
    order: 6,
  },

  // Pickup and Warehousing
  [PackageStatusEnum.SHIPMENT_PICKUP_ASSIGN]: {
    order: 9,
  },
  [PackageStatusEnum.SHIPMENT_DROPPED]: {
    order: 10,
  },
  [PackageStatusEnum.SHIPMENT_BOOKED]: {
    order: 11,
  },
  [PackageStatusEnum.IN_WAREHOUSE_FACILITY]: {
    order: 12,
  },

  // Customs & Forwarding
  [PackageStatusEnum.SHIPMENT_DISPATCHED_TO_FORWARDER]: {
    order: 15,
  },
  [PackageStatusEnum.SHIPMENT_UNDER_CUSTOM_CLEARANCE]: {
    order: 16,
  },
  [PackageStatusEnum.SHIPMENT_IN_CUSTOMS_WAREHOUSE]: {
    order: 17,
  },
  [PackageStatusEnum.SHIPMENT_DEPARTED]: {
    order: 18,
  },

  // Transit
  [PackageStatusEnum.SHIPMENT_IN_TRANSIT]: {
    order: 21,
  },
  [PackageStatusEnum.SHIPMENT_DEPARTED_TRANSIT]: {
    order: 22,
  },

  // Destination Processing
  [PackageStatusEnum.SHIPMENT_ARRIVED_DESTINATION]: {
    order: 25,
  },
  [PackageStatusEnum.SHIPMENT_UNDER_DESTINATION_CUSTOMS_CLEARANCE]: {
    order: 26,
  },
  [PackageStatusEnum.SHIPMENT_IN_DESTINATION_WAREHOUSE]: {
    order: 27,
  },

  // Final Delivery Stages
  [PackageStatusEnum.OUT_FOR_DELIVERY]: {
    order: 30,
  },
  [PackageStatusEnum.SHIPMENT_DELIVERED]: { order: 31 },

  // Rejections and Cancellations
  [PackageStatusEnum.CANCELLED]: { order: -3 }, // End state
  [PackageStatusEnum.REJECTED_HYRE]: { order: -2 }, // End state
  [PackageStatusEnum.REJECTED_VENDOR]: { order: -1 }, // End state
};
