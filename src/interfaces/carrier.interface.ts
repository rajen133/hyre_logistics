import { IAuditMetadata } from "./utils.interface";

export type ObjectID = string;

export type UserTimestampSchemaInterface = IAuditMetadata;

export interface CarrierInterface extends UserTimestampSchemaInterface {
  _id: ObjectID;
  name: string;
  logo?: string;
  description?: string;
  isActive?: boolean;
}
