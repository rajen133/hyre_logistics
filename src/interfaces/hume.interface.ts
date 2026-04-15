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
export type HumeService = "HYRE" | "HYRE_CARGO" | "HYRE_DOMESTIC_LOGISTIC";
export type HumeTemplateStatus = "draft" | "active" | "archived";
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

export enum HumeActionEntityTypeEnum {
  SHIPMENT = "shipment",
  CAMPAIGN = "campaign",
  TEMPLATE = "template",
  SENDER_ADDRESS = "sender_address",
  CONTACT_LIST = "contact_list",
  SEGMENT = "segment",
}

export enum HumeActionEnum {
  SHIPMENT_ORDERED = "shipment_ordered",
  SHIPMENT_BOOKED = "shipment_booked",
  SHIPMENT_PICKUP_ASSIGNED = "shipment_pickup_assigned",
  SHIPMENT_PICKUP_COMPLETED = "shipment_pickup_completed",
  SHIPMENT_WAREHOUSE_INTAKE = "shipment_warehouse_intake",
  SHIPMENT_FORWARDER_DISPATCHED = "shipment_forwarder_dispatched",
  SHIPMENT_IN_TRANSIT = "shipment_in_transit",
  SHIPMENT_DESTINATION_ARRIVED = "shipment_destination_arrived",
  SHIPMENT_OUT_FOR_DELIVERY = "shipment_out_for_delivery",
  SHIPMENT_DELIVERED = "shipment_delivered",
  SHIPMENT_CANCELLED = "shipment_cancelled",
  SHIPMENT_REJECTED = "shipment_rejected",
  CAMPAIGN_CREATED = "campaign_created",
  CAMPAIGN_SCHEDULED = "campaign_scheduled",
  CAMPAIGN_PROCESSING = "campaign_processing",
  CAMPAIGN_COMPLETED = "campaign_completed",
  CAMPAIGN_FAILED = "campaign_failed",
  CAMPAIGN_PAUSED = "campaign_paused",
  TEMPLATE_CREATED = "template_created",
  TEMPLATE_UPDATED = "template_updated",
  TEMPLATE_ACTIVATED = "template_activated",
  TEMPLATE_ARCHIVED = "template_archived",
  SENDER_ADDRESS_CREATED = "sender_address_created",
  SENDER_ADDRESS_UPDATED = "sender_address_updated",
  SENDER_ADDRESS_ACTIVATED = "sender_address_activated",
  SENDER_ADDRESS_ARCHIVED = "sender_address_archived",
  CONTACT_LIST_CREATED = "contact_list_created",
  CONTACT_LIST_UPDATED = "contact_list_updated",
  CONTACT_LIST_ARCHIVED = "contact_list_archived",
  SEGMENT_CREATED = "segment_created",
  SEGMENT_UPDATED = "segment_updated",
  SEGMENT_ARCHIVED = "segment_archived",
}

export enum HumeActionMappingStatusEnum {
  ACTIVE = "active",
  ARCHIVED = "archived",
}

export type HumeActionOption = {
  description: string;
  label: string;
  value: HumeActionEnum;
};

export const HumeActionEntityTypeOptions: Array<{
  description: string;
  label: string;
  value: HumeActionEntityTypeEnum;
}> = [
  {
    description: "Shipment lifecycle events from the logistics flow.",
    label: "Shipment",
    value: HumeActionEntityTypeEnum.SHIPMENT,
  },
  {
    description: "Campaign lifecycle events.",
    label: "Campaign",
    value: HumeActionEntityTypeEnum.CAMPAIGN,
  },
  {
    description: "Template lifecycle events.",
    label: "Template",
    value: HumeActionEntityTypeEnum.TEMPLATE,
  },
  {
    description: "Sender address lifecycle events.",
    label: "Sender Address",
    value: HumeActionEntityTypeEnum.SENDER_ADDRESS,
  },
  {
    description: "Contact list lifecycle events.",
    label: "Contact List",
    value: HumeActionEntityTypeEnum.CONTACT_LIST,
  },
  {
    description: "Segment lifecycle events.",
    label: "Segment",
    value: HumeActionEntityTypeEnum.SEGMENT,
  },
];

export const HumeActionOptionsByEntityType: Record<HumeActionEntityTypeEnum, HumeActionOption[]> = {
  [HumeActionEntityTypeEnum.SHIPMENT]: [
    {
      description: "Shipment record created and ready for processing.",
      label: "Shipment ordered",
      value: HumeActionEnum.SHIPMENT_ORDERED,
    },
    {
      description: "Shipment confirmed and queued for dispatch.",
      label: "Shipment booked",
      value: HumeActionEnum.SHIPMENT_BOOKED,
    },
    {
      description: "Pickup partner or rider assigned.",
      label: "Pickup assigned",
      value: HumeActionEnum.SHIPMENT_PICKUP_ASSIGNED,
    },
    {
      description: "Pickup completed and shipment received.",
      label: "Pickup completed",
      value: HumeActionEnum.SHIPMENT_PICKUP_COMPLETED,
    },
    {
      description: "Shipment accepted into the warehouse flow.",
      label: "Warehouse intake",
      value: HumeActionEnum.SHIPMENT_WAREHOUSE_INTAKE,
    },
    {
      description: "Shipment handed over to the forwarder.",
      label: "Forwarder dispatched",
      value: HumeActionEnum.SHIPMENT_FORWARDER_DISPATCHED,
    },
    {
      description: "Shipment is actively moving between hubs.",
      label: "In transit",
      value: HumeActionEnum.SHIPMENT_IN_TRANSIT,
    },
    {
      description: "Shipment reached the destination hub.",
      label: "Destination arrived",
      value: HumeActionEnum.SHIPMENT_DESTINATION_ARRIVED,
    },
    {
      description: "Shipment is with the final delivery rider.",
      label: "Out for delivery",
      value: HumeActionEnum.SHIPMENT_OUT_FOR_DELIVERY,
    },
    {
      description: "Shipment delivered to the recipient.",
      label: "Delivered",
      value: HumeActionEnum.SHIPMENT_DELIVERED,
    },
    {
      description: "Shipment cancelled before completion.",
      label: "Cancelled",
      value: HumeActionEnum.SHIPMENT_CANCELLED,
    },
    {
      description: "Shipment rejected by the target party.",
      label: "Rejected",
      value: HumeActionEnum.SHIPMENT_REJECTED,
    },
  ],
  [HumeActionEntityTypeEnum.CAMPAIGN]: [
    {
      description: "Campaign record created in draft state.",
      label: "Campaign created",
      value: HumeActionEnum.CAMPAIGN_CREATED,
    },
    {
      description: "Campaign scheduled for a future time.",
      label: "Campaign scheduled",
      value: HumeActionEnum.CAMPAIGN_SCHEDULED,
    },
    {
      description: "Campaign is currently being processed.",
      label: "Campaign processing",
      value: HumeActionEnum.CAMPAIGN_PROCESSING,
    },
    {
      description: "Campaign completed successfully.",
      label: "Campaign completed",
      value: HumeActionEnum.CAMPAIGN_COMPLETED,
    },
    {
      description: "Campaign failed during execution.",
      label: "Campaign failed",
      value: HumeActionEnum.CAMPAIGN_FAILED,
    },
    {
      description: "Campaign paused by an operator.",
      label: "Campaign paused",
      value: HumeActionEnum.CAMPAIGN_PAUSED,
    },
  ],
  [HumeActionEntityTypeEnum.TEMPLATE]: [
    {
      description: "Template created and saved.",
      label: "Template created",
      value: HumeActionEnum.TEMPLATE_CREATED,
    },
    {
      description: "Template content updated.",
      label: "Template updated",
      value: HumeActionEnum.TEMPLATE_UPDATED,
    },
    {
      description: "Template marked as active.",
      label: "Template activated",
      value: HumeActionEnum.TEMPLATE_ACTIVATED,
    },
    {
      description: "Template archived from active use.",
      label: "Template archived",
      value: HumeActionEnum.TEMPLATE_ARCHIVED,
    },
  ],
  [HumeActionEntityTypeEnum.SENDER_ADDRESS]: [
    {
      description: "Sender address created.",
      label: "Sender address created",
      value: HumeActionEnum.SENDER_ADDRESS_CREATED,
    },
    {
      description: "Sender address updated.",
      label: "Sender address updated",
      value: HumeActionEnum.SENDER_ADDRESS_UPDATED,
    },
    {
      description: "Sender address activated.",
      label: "Sender address activated",
      value: HumeActionEnum.SENDER_ADDRESS_ACTIVATED,
    },
    {
      description: "Sender address archived.",
      label: "Sender address archived",
      value: HumeActionEnum.SENDER_ADDRESS_ARCHIVED,
    },
  ],
  [HumeActionEntityTypeEnum.CONTACT_LIST]: [
    {
      description: "Contact list created.",
      label: "Contact list created",
      value: HumeActionEnum.CONTACT_LIST_CREATED,
    },
    {
      description: "Contact list updated.",
      label: "Contact list updated",
      value: HumeActionEnum.CONTACT_LIST_UPDATED,
    },
    {
      description: "Contact list archived.",
      label: "Contact list archived",
      value: HumeActionEnum.CONTACT_LIST_ARCHIVED,
    },
  ],
  [HumeActionEntityTypeEnum.SEGMENT]: [
    {
      description: "Segment created.",
      label: "Segment created",
      value: HumeActionEnum.SEGMENT_CREATED,
    },
    {
      description: "Segment updated.",
      label: "Segment updated",
      value: HumeActionEnum.SEGMENT_UPDATED,
    },
    {
      description: "Segment archived.",
      label: "Segment archived",
      value: HumeActionEnum.SEGMENT_ARCHIVED,
    },
  ],
};

export const HumeActionEntityTypeActionMap: Record<HumeActionEntityTypeEnum, HumeActionEnum[]> =
  Object.fromEntries(
    Object.entries(HumeActionOptionsByEntityType).map(([entityType, actions]) => [
      entityType,
      actions.map((action) => action.value),
    ])
  ) as Record<HumeActionEntityTypeEnum, HumeActionEnum[]>;

export const HUME_ACTION_CONTACT_LIST_BACKED_SEND_TO_VALUES = [
  "vendor",
  "receiver",
  "shipper",
  "customer",
] as const;

export interface HumeActionMapping {
  _id: string;
  service: HumeService;
  entityType: HumeActionEntityTypeEnum;
  action: HumeActionEnum;
  channel: Channel;
  sendTo: HumeSendTo;
  templateCode: string;
  sourceService?: string;
  eventType?: string;
  recipientPath?: string;
  triggerFilters?: Record<string, unknown>;
  senderAddress?: string;
  contactListId?: string;
  segmentId?: string;
  variableBindings?: {
    templateField: string;
    sourcePath: string;
    defaultValue?: string | number | boolean;
  }[];
  sourceFields?: string[];
  status?: HumeActionMappingStatusEnum;
}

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
  isActive?: boolean;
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
  _id: string;
  channel: Channel;
  address: string;
  name?: string;
  isActive?: boolean;
}
