import { KycStatusEnum } from "./enum.interface";
import { IAuditMetadata } from "./utils.interface";
import { IUser } from "./user.interface";

export enum GenderEnum {
  MALE = "MALE",
  FEMALE = "FEMALE",
  OTHER = "OTHER",
}
export enum KycDocumentTypeEnum {
  "NONE" = "NONE",
  "CITIZENSHIP" = "CITIZENSHIP",
  "LICENSE" = "LICENSE",
  "NATIONAL_ID" = "NATIONAL_ID",
  "PASSPORT" = "PASSPORT",
  "VOTER_ID" = "VOTER_ID",
  "PAN" = "PAN",
}

type IKycFormBaseValues = Partial<
  Pick<
    IKyc,
    | "phone"
    | "legalName"
    | "displayPicture"
    | "gender"
    | "dateOfBirth"
    | "dateOfBirthBS"
    | "documentType"
    | "documentNumber"
    | "frontImage"
    | "backImage"
    | "issuedPlace"
    | "issuedDate"
    | "expiryDate"
    | "customerID"
  >
>;

export type IKycFormValues = Omit<
  IKycFormBaseValues,
  "dateOfBirth" | "issuedDate" | "expiryDate" | "dateOfBirthBS"
> & {
  otp: string;
  dateOfBirth: string;
  issuedDate: string;
  expiryDate: string;
  dateOfBirthBS: string;
};

export interface IKyc extends IAuditMetadata {
  _id: string;
  phone: string;
  legalName: string;
  displayPicture: string;

  attemptedCount: number;
  customer: Partial<IUser>;
  customerEmail?: string;
  customerID?: string;
  gender: GenderEnum;
  dateOfBirth: Date;
  dateOfBirthBS: string;
  documentType: KycDocumentTypeEnum;
  frontImage: string;
  backImage: string;

  issuedPlace: string;
  issuedDate: Date;
  expiryDate: Date;
  documentNumber: string;

  status: KycStatusEnum;
  adminActionBy: string;
  adminRemarks: string;
  adminActionAt: Date;
}
