import { IAuditMetadata } from "./utils.interface";

export type ObjectID = string;

export interface UserTimestampSchemaInterface extends IAuditMetadata {}

export interface CarrierInterface extends UserTimestampSchemaInterface {
  _id: ObjectID;
  name: string;
  logo?: string;
  description?: string;
  isActive?: boolean;
}
