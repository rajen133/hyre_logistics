export type Channel = "email" | "sms";
export type HumeScheduleType = "instant" | "scheduled";
export type HumeCampaignType = "shipment" | "coupon" | "custom";
export type HumeCampaignStatus =
  | "draft"
  | "scheduled"
  | "processing"
  | "completed"
  | "failed"
  | "paused";
export type HumeSendTo = "vendor" | "receiver" | "shipper" | "customer" | "custom";
export type HumeTemplateStatus = "draft" | "active" | "archived";
export type HumeTemplateApprovalStatus = "pending" | "approved" | "rejected";
export type HumeTemplateFieldType = "string" | "number" | "boolean" | "date";
export type HumeContentType = "plain_text" | "html";
export type HumeContactListSourceType =
  | "custom"
  | "customer"
  | "vendor"
  | "shipper"
  | "consignee"
  | "admin"
  | "hyre_staff";
export type HumeContactFieldType =
  | "email"
  | "phone"
  | "text"
  | "boolean"
  | "number"
  | "date"
  | "single_option"
  | "multi_option";
export type HumeContactStatus = "active" | "unsubscribed" | "bounced" | "suppressed";
export type HumeSegmentStatus = "active" | "archived";
export type HumeContactValue = string | number | boolean | Date | string[] | null;

export interface HumeTemplateField {
  key: string;
  label?: string;
  type: HumeTemplateFieldType;
  required?: boolean;
  enum?: string[];
  maxLen?: number;
}

export interface HumeTemplateAttachment {
  name: string;
  storageKey: string;
  mime?: string;
  size?: number;
}

export interface HumeContactListField {
  key: string;
  label: string;
  type: HumeContactFieldType;
  required?: boolean;
  primaryEmail?: boolean;
  primaryPhone?: boolean;
  isUnique?: boolean;
  min?: number;
  max?: number;
  minLen?: number;
  maxLen?: number;
  pattern?: string;
  options?: string[];
}

export interface HumeContactList {
  _id: string;
  name: string;
  description?: string;
  sourceType: HumeContactListSourceType;
  isSeed?: boolean;
  isActive?: boolean;
  fields: HumeContactListField[];
}

export interface HumeContact {
  _id: string;
  contactListId: string;
  userId?: string;
  email?: string;
  phone?: string;
  name?: string;
  locale?: string;
  timezone?: string;
  tags?: string[];
  status?: HumeContactStatus;
  values?: Record<string, HumeContactValue>;
  source?: "import" | "sync" | "manual" | "system";
}

export interface HumeSegmentQuery {
  filter: Record<string, unknown>;
  sort?: Record<string, 1 | -1>;
  limit?: number;
}

export interface HumeSegment {
  _id: string;
  contactListId: string;
  name: string;
  description?: string;
  query: HumeSegmentQuery;
  status: HumeSegmentStatus;
}

export interface HumeTemplate {
  _id: string;
  name: string;
  description?: string;
  templateCode: string;
  channel: Channel;
  contentType?: HumeContentType;
  content?: string;
  templateStorageKey?: string;
  dynamicFields: HumeTemplateField[];
  attachments?: HumeTemplateAttachment[];
  approvedStatus: HumeTemplateApprovalStatus;
  status: HumeTemplateStatus;
  templateJson?: Record<string, any>;
  isDefault?: boolean;
  isClone?: boolean;
  isArchived?: boolean;
}

export interface HumeCampaignMetric {
  total?: number;
  sent?: number;
  delivered?: number;
  failed?: number;
  opened?: number;
  clicked?: number;
}

export interface HumeCampaignRecipient {
  userId?: string;
  email?: string;
  phone?: string;
}

export interface HumeCampaign {
  _id: string;
  campaignType: HumeCampaignType;
  channel: Channel;
  templateCode: string;
  action: string;
  service?: string;
  entityType?: string;
  sourceService?: string;
  sendTo: HumeSendTo;
  senderAddress?: string;
  segmentId?: string;
  contactListId?: string;
  explicitTo?: HumeCampaignRecipient[];
  scheduleType: HumeScheduleType;
  scheduledOn?: string;
  timezone?: string;
  status: HumeCampaignStatus;
  metrics?: HumeCampaignMetric;
  meta?: Record<string, any>;
}

export interface SenderAddress {
  id: string;
  channel: Channel;
  address: string;
  isDefault: boolean;
  verified: boolean;
}
