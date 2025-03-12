import { CountryType } from "./enum.interface";
import { ICourierRateCharge, IDeliveryType, IVendor } from "./cargo.interface";

export interface IOrderItems {
  commodity: string[];
  description: string;
  length: number;
  breadth: number;
  height: number;
  weight: number;

  isHandleWithCare?: false; // TODO: implement this

  serialNumber?: number;
  volumetricWeight?: number;
  chargeableWeight?: number;
  quantityInBox?: number;
  photoByCustomer: string[]; // TODO: add this
  photoByVendor: string[]; // TODO: add this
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
  vendor: string;
  weight?: number;
  deliveryType: string;
  sourceCountry: CountryType;
  destinationCountry: CountryType;
  isSelfDrop: boolean;
  pickupTimeSlot: Date;
  consignee: {
    profile: string;
  };
  itemsCustomer: IOrderItems[];
  shipper: IShipper;
  specialInstructionByCustomer: string;
}

export interface IBiddingDeliveryOptions {
  deliveryType: IDeliveryType;
  rateSlab: ICourierRateCharge[];
  baseCharge: number;
  freightCharge: number;
  totalCharge: number;
}

export interface IBidding {
  vendor: IVendor;
  distanceInLabel: number;
  currentAverageRating: number;
  totalRating: number;
  deliveryOptions: IBiddingDeliveryOptions[];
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
