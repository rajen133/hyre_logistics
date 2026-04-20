import type { IPaginateData } from "./utils.interface";

export type AuditLogUser = {
  _id?: string;
  email?: string;
  username?: string;
  displayPicture?: string;
  name?: {
    first?: string;
    last?: string;
  };
  phone?: string;
  kycStatus?: string;
};

export type AuditLogListDocument = {
  _id?: string;
  id?: string;
  auditId?: string;
  action?: string;
  entity?: string;
  status?: string;
  userId?: AuditLogUser | string | null;
  createdAt?: string;
  description?: string;
};

export type AuditLogDocument = {
  _id?: string;
  id?: string;
  auditId?: string;
  version?: string;
  ownerType?: string | null;
  owner?: string | null;
  actorType?: string | null;
  action?: string;
  entity?: string;
  entityId?: string;
  status?: string;
  errorMessage?: string | null;
  workspaceId?: string | number | number[] | null;
  meta?: Record<string, unknown> | unknown;
  userId?: AuditLogUser | string | null;
  requestId?: string | null;
  httpMethod?: string | null;
  route?: string | null;
  ip?: string | null;
  userAgent?: string | null;
  deviceType?: string | null;
  platform?: string | null;
  createdAt?: string;
  updatedAt?: string;
  description?: string;
  oldValue?: unknown;
  newValue?: unknown;
};

export type AuditLogListResponse = IPaginateData<AuditLogListDocument>;
