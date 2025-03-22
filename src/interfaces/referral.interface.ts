import { IAuditMetadata } from "./utils.interface";

export interface IReferral extends IAuditMetadata {
  _id: string;
  referredBy: string; // user who refer in the launch
  referredUser: string; // who receives referral
  referredPoint: number; // point for referredUser
  referrerPoint: number; // point for referredBy
}
