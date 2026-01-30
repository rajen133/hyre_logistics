export type Channel = "email" | "sms";

export interface HumpTemplate {
  id: string;
  templateCode: string;
  name: string;
  channel: Channel;
  dynamicFields: { name: string; required: boolean }[];
  status: "draft" | "active" | "archived";
  approvedStatus: "pending" | "approved" | "rejected";
}

export interface HumpCampaign {
  id: string;
  campaignType: "shipment" | "coupon" | "custom";
  action: string;
  channel: Channel;
  status: string;
  scheduledOn?: string;
  metrics?: {
    total: number;
    sent: number;
    failed: number;
  };
}

export interface SenderAddress {
  id: string;
  channel: Channel;
  address: string;
  isDefault: boolean;
  verified: boolean;
}
