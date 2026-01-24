import { IAuditMetadata } from "./utils.interface";

export interface IRestrictedGroup extends IAuditMetadata {
  _id: string;
  name: string;
  description?: string;
  itemsCount?: number;
}

export interface IRestrictedItem extends IAuditMetadata {
  _id: string;
  name: string;
  description?: string;
  imageFileName?: string;
  group?: string | IRestrictedGroup;
}
