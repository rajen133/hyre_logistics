import { AccessPolicyEnum } from "./role.interface";
import { KycStatusEnum, UserType } from "./enum.interface";
import { IVendor } from "./cargo.interface";

export interface IUser {
  displayPicture: string;
  email: string;
  isActive: boolean;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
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

  role: {
    _id: string;
    name: string;
    slug: string;
    privileges?: string[];
  };

  vendor?: IVendor;
  accessPolicies?: Partial<Record<AccessPolicyEnum, boolean>>;
  createdAt?: Date;
}

export interface IAdminUser {
  _id: string;
  email: string;
  name: {
    first: string;
    last: string;
  };
  customer: IUser;
  role: {
    _id: string;
    userType: string;
    slug: string;
    name: string;
    isSeed: boolean;
    isActive: boolean;
    privileges?: string[];
  };
  vendor?: IVendor;
  userType?: string;
  isPrimaryUser: boolean;
  lastLoginAt: number;
  isActive: boolean;
}
export interface IUserFormValues {
  _id?: string;
  workspaceID?: string;
  name: {
    first: string;
    last: string;
  };
  email: string;
  role: string;
  vendorID?: string;
  userType?: string;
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
  geo?: Record<string, unknown>;
}
