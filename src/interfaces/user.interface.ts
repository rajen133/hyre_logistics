import { CountryType, KycStatusEnum, UserType } from "./enum.interface";
import { IVendor } from "./cargo.interface";

export interface IUser {
  displayPicture: string;
  email: string;
  isActive: boolean;
  isEmailVerified: boolean;
  isSeed: boolean;
  kycStatus: KycStatusEnum;
  hasProfileSetup: boolean;
  name: { first: string; last: string };
  phone: string;
  referralCode: string;
  userID: string;
  userType: UserType;
  username: string;
  _id: string;
  vendor?: IVendor;
}

export interface IAddress {
  street: string;
  city: string;
  county: string;
  postalCode: string;
}
export interface IConsignee {
  _id: string;
  name: string;
  phone: string;
  secondaryPhone: string;
  email: string;
  photo: string;
  country: string;
  address: IAddress;
  geo?: {};
}
