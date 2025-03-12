import { CountryType, KycStatusEnum, UserType } from "./enum.interface";

export interface IUser {
  displayPicture: string;
  email: string;
  isActive: boolean;
  isEmailVerified: boolean;
  isSeed: boolean;
  kycStatus: KycStatusEnum;
  name: { first: string; last: string };
  phone: string;
  referralCode: string;
  userID: string;
  userType: UserType;
  username: string;
  _id: string;
}

export interface IConsignee {
  _id: string;
  name: string;
  phone: string;
  secondaryPhone: string;
  email: string;
  photo: string;
  latitude: number;
  longitude: number;
  country: CountryType;
  address: {
    street: string;
    city: string;
    county: string;
    country: CountryType;
    postalCode: string;
  };
}
