import { IAuditMetadata } from "./utils.interface";

export interface IDeliveryType extends IAuditMetadata {
  _id: string;
  name: string;
  description?: string;
  icon?: string;
  benefits?: string[];
}
export interface IBadge extends IAuditMetadata {
  _id: string;
  name: string;
  description: string;
  icon?: string;
  benchmark?: string[];
}
