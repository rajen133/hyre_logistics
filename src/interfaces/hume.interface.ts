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
