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
  PAYMENT = "payment",
  KYC = "kyc",
  CHAT = "chat",
  WITHDRAW = "withdraw",
  COUPON = "coupon",
  VENDOR = "vendor",
}

export enum HumeActionEnum {
  SHIPMENT_CREATED = "shipment_created",
  SHIPMENT_BOOKED = "shipment_booked",
  SHIPMENT_PICKUP_ASSIGNED = "shipment_pickup_assigned",
  SHIPMENT_PICKUP_COMPLETED = "shipment_pickup_completed",
  SHIPMENT_IN_TRANSIT = "shipment_in_transit",
  SHIPMENT_DELIVERED = "shipment_delivered",
  SHIPMENT_CANCELLED = "shipment_cancelled",
  SHIPMENT_REJECTED = "shipment_rejected",
  PAYMENT_WALLET_LOAD_REQUESTED = "payment_wallet_load_requested",
  PAYMENT_WALLET_LOAD_COMPLETED = "payment_wallet_load_completed",
  PAYMENT_CARGO_PAYMENT_INITIATED = "payment_cargo_payment_initiated",
  PAYMENT_CARGO_PAYMENT_COMPLETED = "payment_cargo_payment_completed",
  PAYMENT_FAILED = "payment_failed",
  KYC_SUBMITTED = "kyc_submitted",
  KYC_UNDER_REVIEW = "kyc_under_review",
  KYC_APPROVED = "kyc_approved",
  KYC_REJECTED = "kyc_rejected",
  CHAT_STARTED = "chat_started",
  CHAT_MESSAGE_RECEIVED = "chat_message_received",
  CHAT_ASSIGNED = "chat_assigned",
  CHAT_RESOLVED = "chat_resolved",
  CHAT_REOPENED = "chat_reopened",
  WITHDRAW_REQUESTED = "withdraw_requested",
  WITHDRAW_APPROVED = "withdraw_approved",
  WITHDRAW_REJECTED = "withdraw_rejected",
  WITHDRAW_PROCESSING = "withdraw_processing",
  WITHDRAW_COMPLETED = "withdraw_completed",
  WITHDRAW_FAILED = "withdraw_failed",
  COUPON_CREATED = "coupon_created",
  COUPON_ACTIVATED = "coupon_activated",
  COUPON_REDEEMED = "coupon_redeemed",
  COUPON_EXPIRED = "coupon_expired",
  COUPON_DISABLED = "coupon_disabled",
  VENDOR_CREATED = "vendor_created",
  VENDOR_UPDATED = "vendor_updated",
  VENDOR_APPROVED = "vendor_approved",
  VENDOR_SUSPENDED = "vendor_suspended",
  VENDOR_REACTIVATED = "vendor_reactivated",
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
    description: "Shipment lifecycle events from booking through delivery.",
    label: "Shipment",
    value: HumeActionEntityTypeEnum.SHIPMENT,
  },
  {
    description: "Wallet load, freight payment, and transaction lifecycle events.",
    label: "Payment",
    value: HumeActionEntityTypeEnum.PAYMENT,
  },
  {
    description: "KYC submission and review lifecycle events.",
    label: "KYC",
    value: HumeActionEntityTypeEnum.KYC,
  },
  {
    description: "Support chat and thread lifecycle events.",
    label: "Chat",
    value: HumeActionEntityTypeEnum.CHAT,
  },
  {
    description: "Withdraw request and settlement lifecycle events.",
    label: "Withdraw",
    value: HumeActionEntityTypeEnum.WITHDRAW,
  },
  {
    description: "Coupon lifecycle events across issuance and redemption.",
    label: "Coupon",
    value: HumeActionEntityTypeEnum.COUPON,
  },
  {
    description: "Vendor onboarding and lifecycle events.",
    label: "Vendor",
    value: HumeActionEntityTypeEnum.VENDOR,
  },
];

export const HumeActionEntityTypeServiceMap: Record<HumeActionEntityTypeEnum, HumeService[]> = {
  [HumeActionEntityTypeEnum.SHIPMENT]: ["HYRE_CARGO", "HYRE_DOMESTIC_LOGISTIC"],
  [HumeActionEntityTypeEnum.PAYMENT]: ["HYRE", "HYRE_CARGO", "HYRE_DOMESTIC_LOGISTIC"],
  [HumeActionEntityTypeEnum.KYC]: ["HYRE"],
  [HumeActionEntityTypeEnum.CHAT]: ["HYRE", "HYRE_CARGO", "HYRE_DOMESTIC_LOGISTIC"],
  [HumeActionEntityTypeEnum.WITHDRAW]: ["HYRE"],
  [HumeActionEntityTypeEnum.COUPON]: ["HYRE", "HYRE_CARGO", "HYRE_DOMESTIC_LOGISTIC"],
  [HumeActionEntityTypeEnum.VENDOR]: ["HYRE", "HYRE_CARGO", "HYRE_DOMESTIC_LOGISTIC"],
};

export const HumeActionOptionsByEntityType: Record<HumeActionEntityTypeEnum, HumeActionOption[]> = {
  [HumeActionEntityTypeEnum.SHIPMENT]: [
    {
      description: "A shipment record was created.",
      label: "Shipment created",
      value: HumeActionEnum.SHIPMENT_CREATED,
    },
    {
      description: "Shipment was confirmed and booked.",
      label: "Shipment booked",
      value: HumeActionEnum.SHIPMENT_BOOKED,
    },
    {
      description: "Pickup partner was assigned.",
      label: "Pickup assigned",
      value: HumeActionEnum.SHIPMENT_PICKUP_ASSIGNED,
    },
    {
      description: "Shipment pickup was completed.",
      label: "Pickup completed",
      value: HumeActionEnum.SHIPMENT_PICKUP_COMPLETED,
    },
    {
      description: "Shipment is actively moving in transit.",
      label: "In transit",
      value: HumeActionEnum.SHIPMENT_IN_TRANSIT,
    },
    {
      description: "Shipment reached the recipient.",
      label: "Delivered",
      value: HumeActionEnum.SHIPMENT_DELIVERED,
    },
    {
      description: "Shipment was cancelled.",
      label: "Cancelled",
      value: HumeActionEnum.SHIPMENT_CANCELLED,
    },
    {
      description: "Shipment was rejected.",
      label: "Rejected",
      value: HumeActionEnum.SHIPMENT_REJECTED,
    },
  ],
  [HumeActionEntityTypeEnum.PAYMENT]: [
    {
      description: "Wallet load has been requested.",
      label: "Wallet load requested",
      value: HumeActionEnum.PAYMENT_WALLET_LOAD_REQUESTED,
    },
    {
      description: "Wallet load has been completed.",
      label: "Wallet load completed",
      value: HumeActionEnum.PAYMENT_WALLET_LOAD_COMPLETED,
    },
    {
      description: "Cargo payment has been initiated.",
      label: "Cargo payment initiated",
      value: HumeActionEnum.PAYMENT_CARGO_PAYMENT_INITIATED,
    },
    {
      description: "Cargo payment has been completed.",
      label: "Cargo payment completed",
      value: HumeActionEnum.PAYMENT_CARGO_PAYMENT_COMPLETED,
    },
    {
      description: "A payment failed during processing.",
      label: "Payment failed",
      value: HumeActionEnum.PAYMENT_FAILED,
    },
  ],
  [HumeActionEntityTypeEnum.KYC]: [
    {
      description: "KYC submission has been created.",
      label: "KYC submitted",
      value: HumeActionEnum.KYC_SUBMITTED,
    },
    {
      description: "KYC is under admin review.",
      label: "Under review",
      value: HumeActionEnum.KYC_UNDER_REVIEW,
    },
    {
      description: "KYC has been approved.",
      label: "Approved",
      value: HumeActionEnum.KYC_APPROVED,
    },
    {
      description: "KYC has been rejected.",
      label: "Rejected",
      value: HumeActionEnum.KYC_REJECTED,
    },
  ],
  [HumeActionEntityTypeEnum.CHAT]: [
    {
      description: "A support thread was started.",
      label: "Chat started",
      value: HumeActionEnum.CHAT_STARTED,
    },
    {
      description: "A new chat message was received.",
      label: "Message received",
      value: HumeActionEnum.CHAT_MESSAGE_RECEIVED,
    },
    {
      description: "A thread was assigned to an agent.",
      label: "Assigned",
      value: HumeActionEnum.CHAT_ASSIGNED,
    },
    {
      description: "A thread was resolved.",
      label: "Resolved",
      value: HumeActionEnum.CHAT_RESOLVED,
    },
    {
      description: "A thread was reopened.",
      label: "Reopened",
      value: HumeActionEnum.CHAT_REOPENED,
    },
  ],
  [HumeActionEntityTypeEnum.WITHDRAW]: [
    {
      description: "A withdraw request was created.",
      label: "Withdraw requested",
      value: HumeActionEnum.WITHDRAW_REQUESTED,
    },
    {
      description: "A withdraw request was approved.",
      label: "Approved",
      value: HumeActionEnum.WITHDRAW_APPROVED,
    },
    {
      description: "A withdraw request was rejected.",
      label: "Rejected",
      value: HumeActionEnum.WITHDRAW_REJECTED,
    },
    {
      description: "A withdraw request is being processed.",
      label: "Processing",
      value: HumeActionEnum.WITHDRAW_PROCESSING,
    },
    {
      description: "Withdraw money was paid out.",
      label: "Completed",
      value: HumeActionEnum.WITHDRAW_COMPLETED,
    },
    {
      description: "Withdraw processing failed.",
      label: "Failed",
      value: HumeActionEnum.WITHDRAW_FAILED,
    },
  ],
  [HumeActionEntityTypeEnum.COUPON]: [
    {
      description: "A coupon was created.",
      label: "Coupon created",
      value: HumeActionEnum.COUPON_CREATED,
    },
    {
      description: "A coupon was activated.",
      label: "Coupon activated",
      value: HumeActionEnum.COUPON_ACTIVATED,
    },
    {
      description: "A coupon was redeemed.",
      label: "Coupon redeemed",
      value: HumeActionEnum.COUPON_REDEEMED,
    },
    {
      description: "A coupon expired.",
      label: "Coupon expired",
      value: HumeActionEnum.COUPON_EXPIRED,
    },
    {
      description: "A coupon was disabled.",
      label: "Coupon disabled",
      value: HumeActionEnum.COUPON_DISABLED,
    },
  ],
  [HumeActionEntityTypeEnum.VENDOR]: [
    {
      description: "A vendor profile was created.",
      label: "Vendor created",
      value: HumeActionEnum.VENDOR_CREATED,
    },
    {
      description: "A vendor profile was updated.",
      label: "Vendor updated",
      value: HumeActionEnum.VENDOR_UPDATED,
    },
    {
      description: "A vendor was approved.",
      label: "Vendor approved",
      value: HumeActionEnum.VENDOR_APPROVED,
    },
    {
      description: "A vendor was suspended.",
      label: "Vendor suspended",
      value: HumeActionEnum.VENDOR_SUSPENDED,
    },
    {
      description: "A vendor was reactivated.",
      label: "Vendor reactivated",
      value: HumeActionEnum.VENDOR_REACTIVATED,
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

export const HumeActionSourceSchemaByEntityType: Record<
  HumeActionEntityTypeEnum,
  {
    description: string;
    label: string;
    options: { description: string; label: string; value: string }[];
  }[]
> = {
  [HumeActionEntityTypeEnum.SHIPMENT]: [
    {
      description: "Core shipment properties and identifiers.",
      label: "Shipment",
      options: [
        {
          description: "Shipment waybill number.",
          label: "Waybill number",
          value: "wayBillNumber",
        },
        { description: "Shipment prefix code.", label: "Prefix code", value: "prefixCode" },
        { description: "Shipment serial number.", label: "Serial number", value: "serialNumber" },
        { description: "Shipment status.", label: "Status", value: "status" },
        { description: "Date the shipment was booked.", label: "Booked date", value: "bookedDate" },
        { description: "Tracking identifier.", label: "Tracking ID", value: "trackingID" },
        {
          description: "Forwarding number.",
          label: "Forwarding number",
          value: "forwardingNumber",
        },
        { description: "Forwarding link.", label: "Forwarding link", value: "forwardingLink" },
        {
          description: "Service provider name.",
          label: "Service provider",
          value: "serviceProvider",
        },
        { description: "Carrier name.", label: "Carrier", value: "carrier" },
        {
          description: "Whether freight is final.",
          label: "Is freight final",
          value: "isFreightFinal",
        },
        { description: "Whether it is self drop.", label: "Is self drop", value: "isSelfDrop" },
        {
          description: "Whether shipment is delivered.",
          label: "Is delivered",
          value: "isDelivered",
        },
        { description: "Whether shipment is returned.", label: "Is returned", value: "isReturned" },
        {
          description: "Whether shipment is cancelled.",
          label: "Is cancelled",
          value: "isCancelled",
        },
        { description: "Source country.", label: "Source country", value: "sourceCountry" },
        {
          description: "Destination country.",
          label: "Destination country",
          value: "destinationCountry",
        },
      ],
    },
    {
      description: "Customer and shipment participants.",
      label: "Parties",
      options: [
        { description: "Customer name.", label: "Customer name", value: "customer.name" },
        { description: "Customer phone.", label: "Customer phone", value: "customer.phone" },
        { description: "Customer email.", label: "Customer email", value: "customer.email" },
        { description: "Shipper name.", label: "Shipper name", value: "shipper.name" },
        { description: "Shipper phone.", label: "Shipper phone", value: "shipper.phone" },
        { description: "Shipper email.", label: "Shipper email", value: "shipper.email" },
        { description: "Shipper address.", label: "Shipper address", value: "shipper.address" },
        { description: "Consignee name.", label: "Consignee name", value: "consignee.name" },
        { description: "Consignee phone.", label: "Consignee phone", value: "consignee.phone" },
        { description: "Consignee email.", label: "Consignee email", value: "consignee.email" },
        {
          description: "Pickup agent name.",
          label: "Pickup agent name",
          value: "pickupAgent.name",
        },
        {
          description: "Pickup agent phone.",
          label: "Pickup agent phone",
          value: "pickupAgent.phone",
        },
        {
          description: "Pickup agent email.",
          label: "Pickup agent email",
          value: "pickupAgent.email",
        },
        { description: "Vendor name.", label: "Vendor name", value: "vendor.name" },
        {
          description: "Vendor legal name.",
          label: "Vendor legal name",
          value: "vendor.legalName",
        },
        {
          description: "Vendor primary email.",
          label: "Vendor email",
          value: "vendor.primaryEmail",
        },
        { description: "Vendor phone.", label: "Vendor phone", value: "vendor.phone" },
      ],
    },
    {
      description: "Payment and invoice totals associated with the shipment.",
      label: "Payment",
      options: [
        {
          description: "Vendor payment amount.",
          label: "Vendor payment",
          value: "payment.vendorPayment",
        },
        {
          description: "Hyre payment amount.",
          label: "Hyre payment",
          value: "payment.hyrePayment",
        },
        { description: "Order amount.", label: "Order amount", value: "payment.orderAmount" },
        {
          description: "Coupon discount amount.",
          label: "Coupon discount",
          value: "payment.couponDiscount",
        },
        {
          description: "Vendor bears discount flag.",
          label: "Vendor bears coupon discount",
          value: "payment.vendorBearsCouponDiscount",
        },
        {
          description: "Vendor amount before discount.",
          label: "Vendor amount before discount",
          value: "payment.vendorAmountBeforeDiscount",
        },
        {
          description: "Hyre amount before discount.",
          label: "Hyre amount before discount",
          value: "payment.hyreAmountBeforeDiscount",
        },
        { description: "Invoice number.", label: "Invoice number", value: "invoice.invoiceNumber" },
        { description: "Invoice date.", label: "Invoice date", value: "invoice.invoiceDate" },
        { description: "Invoice amount.", label: "Invoice amount", value: "invoice.invoiceAmount" },
        {
          description: "Total shipment weight.",
          label: "Total weight",
          value: "invoice.totalWeight",
        },
        {
          description: "Total chargeable weight.",
          label: "Chargeable weight",
          value: "totalChargeableWeight",
        },
        {
          description: "Applied coupon title.",
          label: "Coupon title",
          value: "appliedCouponId.title",
        },
        {
          description: "Applied coupon code.",
          label: "Coupon code",
          value: "appliedCouponId.code",
        },
        {
          description: "Applied coupon discount.",
          label: "Coupon discount",
          value: "appliedCouponId.discount",
        },
        {
          description: "Applied coupon discount type.",
          label: "Coupon discount type",
          value: "appliedCouponId.discountType",
        },
      ],
    },
  ],
  [HumeActionEntityTypeEnum.PAYMENT]: [
    {
      description: "Wallet load and transaction core fields.",
      label: "Transaction",
      options: [
        { description: "Transaction identifier.", label: "Transaction ID", value: "transactionID" },
        { description: "Transaction prefix code.", label: "Prefix code", value: "prefixCode" },
        {
          description: "Transaction serial number.",
          label: "Serial number",
          value: "serialNumber",
        },
        { description: "Owner type.", label: "Owner type", value: "ownerType" },
        { description: "Owner name.", label: "Owner name", value: "owner.name" },
        { description: "Owner KYC status.", label: "Owner KYC status", value: "owner.kycStatus" },
        { description: "Second party.", label: "Second party", value: "secondParty" },
        { description: "Transaction type.", label: "Transaction type", value: "transactionType" },
        {
          description: "Transaction category.",
          label: "Transaction category",
          value: "transactionCategory",
        },
        { description: "Transaction activity ID.", label: "Activity ID", value: "activity" },
        { description: "Transaction amount.", label: "Amount", value: "amount" },
        { description: "Transaction description.", label: "Description", value: "description" },
        { description: "Transaction remarks.", label: "Remarks", value: "remarks" },
        { description: "Service.", label: "Service", value: "service" },
        {
          description: "Transaction status.",
          label: "Transaction status",
          value: "transactionStatus",
        },
        {
          description: "Settlement status.",
          label: "Settlement status",
          value: "settlementStatus",
        },
      ],
    },
    {
      description: "Wallet balance and payment source details.",
      label: "Balance",
      options: [
        {
          description: "Current wallet balance.",
          label: "Current balance",
          value: "atm.mainBalance",
        },
        { description: "Payment source.", label: "Payment source", value: "paymentSource" },
        {
          description: "Transaction settlement status.",
          label: "Settlement",
          value: "settlementStatus",
        },
      ],
    },
  ],
  [HumeActionEntityTypeEnum.KYC]: [
    {
      description: "KYC profile and identity fields.",
      label: "Profile",
      options: [
        { description: "Legal name.", label: "Legal name", value: "legalName" },
        { description: "Phone number.", label: "Phone", value: "phone" },
        { description: "Display picture.", label: "Display picture", value: "displayPicture" },
        { description: "Customer name.", label: "Customer name", value: "customer.name" },
        { description: "Customer phone.", label: "Customer phone", value: "customer.phone" },
        { description: "Customer email.", label: "Customer email", value: "customer.email" },
        { description: "Gender.", label: "Gender", value: "gender" },
        { description: "Date of birth.", label: "Date of birth", value: "dateOfBirth" },
      ],
    },
    {
      description: "Identity document details.",
      label: "Document",
      options: [
        { description: "Document type.", label: "Document type", value: "documentType" },
        { description: "Document number.", label: "Document number", value: "documentNumber" },
        { description: "Front image.", label: "Front image", value: "frontImage" },
        { description: "Back image.", label: "Back image", value: "backImage" },
        { description: "Issued place.", label: "Issued place", value: "issuedPlace" },
        { description: "Issued date.", label: "Issued date", value: "issuedDate" },
        { description: "Expiry date.", label: "Expiry date", value: "expiryDate" },
      ],
    },
    {
      description: "Review and audit fields.",
      label: "Review",
      options: [
        { description: "Status.", label: "Status", value: "status" },
        { description: "Attempt count.", label: "Attempt count", value: "attemptedCount" },
        { description: "Admin remarks.", label: "Admin remarks", value: "adminRemarks" },
        { description: "Admin action at.", label: "Admin action at", value: "adminActionAt" },
        { description: "Admin action by.", label: "Admin action by", value: "adminActionBy" },
      ],
    },
  ],
  [HumeActionEntityTypeEnum.CHAT]: [
    {
      description: "Support thread level fields.",
      label: "Thread",
      options: [
        { description: "Thread status.", label: "Status", value: "status" },
        { description: "Last message.", label: "Last message", value: "lastMessage" },
        { description: "Last message time.", label: "Last message at", value: "lastMessageAt" },
        { description: "Thread priority.", label: "Priority", value: "priority" },
        {
          description: "Unread count for customer.",
          label: "Unread count customer",
          value: "unreadCount.customer",
        },
        {
          description: "Unread count for vendor.",
          label: "Unread count vendor",
          value: "unreadCount.vendor",
        },
        {
          description: "Unread count for Hyre admin.",
          label: "Unread count Hyre admin",
          value: "unreadCount.hyreAdmin",
        },
      ],
    },
    {
      description: "Thread participants.",
      label: "Participants",
      options: [
        { description: "Customer participant.", label: "Customer", value: "participants.customer" },
        { description: "Vendor participant.", label: "Vendor", value: "participants.vendor" },
        {
          description: "Hyre admins flag.",
          label: "Hyre admins",
          value: "participants.hyreAdmins",
        },
      ],
    },
    {
      description: "Thread actions.",
      label: "Actions",
      options: [
        {
          description: "Blocked by action info.",
          label: "Blocked by action",
          value: "blockedBy.actionAt",
        },
        {
          description: "Completion info action time.",
          label: "Completion action",
          value: "completionInfo.actionAt",
        },
        {
          description: "Archived by action time.",
          label: "Archived action",
          value: "archivedBy.actionAt",
        },
      ],
    },
  ],
  [HumeActionEntityTypeEnum.WITHDRAW]: [
    {
      description: "Withdraw request fields.",
      label: "Request",
      options: [
        { description: "Requested amount.", label: "Requested amount", value: "requestedAmount" },
        { description: "Withdraw amount.", label: "Withdraw amount", value: "withdrawAmount" },
        { description: "Customer reason.", label: "Customer reason", value: "customerReason" },
        { description: "Withdraw status.", label: "Status", value: "status" },
        { description: "Requested by.", label: "Requested by", value: "requestedBy" },
        { description: "Has snooze.", label: "Has snooze", value: "hasSnooze" },
        { description: "Snooze at.", label: "Snooze at", value: "snoozeAt" },
      ],
    },
    {
      description: "Withdraw account and settlement fields.",
      label: "Account",
      options: [
        { description: "Withdraw method.", label: "Method", value: "withdrawnTo.method" },
        {
          description: "Bank account name.",
          label: "Bank account name",
          value: "withdrawnTo.bankAccountName",
        },
        {
          description: "Bank account number.",
          label: "Bank account number",
          value: "withdrawnTo.bankAccountNumber",
        },
        { description: "Bank name.", label: "Bank name", value: "withdrawnTo.bankName" },
        { description: "QR image.", label: "QR image", value: "withdrawnTo.qrImage" },
        {
          description: "Mobile number.",
          label: "Mobile number",
          value: "withdrawnTo.mobileNumber",
        },
        {
          description: "Pending request flag.",
          label: "Has pending request",
          value: "withdrawnTo.hasPendingRequest",
        },
      ],
    },
    {
      description: "Withdraw action and audit fields.",
      label: "Settlement",
      options: [
        { description: "ATM balance.", label: "ATM balance", value: "atmBalance" },
        { description: "Proof of payment.", label: "Proof of payment", value: "proofOfPayment" },
        { description: "Transaction reference.", label: "Transaction", value: "transaction" },
        { description: "Action timestamp.", label: "Action at", value: "actionAt" },
        { description: "Action owner.", label: "Action by", value: "actionBy" },
        { description: "Admin remarks.", label: "Admin remarks", value: "adminRemarks" },
      ],
    },
  ],
  [HumeActionEntityTypeEnum.COUPON]: [
    {
      description: "Coupon identifiers and lifecycle fields.",
      label: "Coupon",
      options: [
        { description: "Coupon title.", label: "Title", value: "title" },
        { description: "Coupon code.", label: "Code", value: "code" },
        { description: "Service.", label: "Service", value: "service" },
        { description: "Valid from date.", label: "Valid from", value: "validFrom" },
        { description: "Valid until date.", label: "Valid until", value: "validUntil" },
        { description: "Total quantity.", label: "Total quantity", value: "totalQuantity" },
        {
          description: "Available quantity.",
          label: "Available quantity",
          value: "availableQuantity",
        },
        { description: "Discount amount.", label: "Discount", value: "discount" },
        { description: "Discount type.", label: "Discount type", value: "discountType" },
      ],
    },
    {
      description: "Discount scope and constraints.",
      label: "Conditions",
      options: [
        {
          description: "Applies to all vendors under the service.",
          label: "For all vendors under service",
          value: "forAllVendorUnderService",
        },
        {
          description: "Applies to all delivery types.",
          label: "Select all delivery type",
          value: "selectAllDeliveryType",
        },
        {
          description: "Applies to all carriers.",
          label: "Select all carrier",
          value: "selectAllCarrier",
        },
        { description: "Handling charge flag.", label: "Handling charge", value: "handlingCharge" },
        {
          description: "Discount from vendor flag.",
          label: "Discount from vendor",
          value: "discountFromVendor",
        },
        {
          description: "Minimum spend condition.",
          label: "Minimum spend condition",
          value: "condition.minimumSpendCondition",
        },
        {
          description: "Only on first order flag.",
          label: "Only on first order",
          value: "condition.onlyOnFirstOrder",
        },
      ],
    },
    {
      description: "Coverage and vendor targeting.",
      label: "Coverage",
      options: [
        { description: "Source country.", label: "Source country", value: "sourceCountry" },
        {
          description: "Destination country.",
          label: "Destination country",
          value: "destinationCountry",
        },
        { description: "Vendor list.", label: "Vendor", value: "vendor" },
      ],
    },
  ],
  [HumeActionEntityTypeEnum.VENDOR]: [
    {
      description: "Vendor profile and identity fields.",
      label: "Profile",
      options: [
        { description: "Vendor identifier.", label: "Vendor ID", value: "vendorID" },
        { description: "Slug.", label: "Slug", value: "slug" },
        { description: "Service.", label: "Service", value: "service" },
        { description: "Vendor type.", label: "Vendor type", value: "vendorType" },
        { description: "Display picture.", label: "Display picture", value: "displayPicture" },
        { description: "Name.", label: "Name", value: "name" },
        { description: "Legal name.", label: "Legal name", value: "legalName" },
        { description: "Website.", label: "Website", value: "website" },
        { description: "Primary email.", label: "Primary email", value: "primaryEmail" },
        { description: "Phone.", label: "Phone", value: "phone" },
        { description: "Secondary phone.", label: "Secondary phone", value: "secondaryPhone" },
        { description: "Featured flag.", label: "Is featured", value: "isFeatured" },
      ],
    },
    {
      description: "Compliance and document fields.",
      label: "Compliance",
      options: [
        { description: "KYC status.", label: "KYC status", value: "kycStatus" },
        { description: "PAN number.", label: "PAN number", value: "pan.number" },
        { description: "OCR number.", label: "OCR number", value: "ocr.number" },
        { description: "Ward number.", label: "Ward number", value: "ward.number" },
        {
          description: "Contract description.",
          label: "Contract description",
          value: "contract.description",
        },
        { description: "Tax clearance files.", label: "Tax clearance", value: "taxClearance" },
      ],
    },
    {
      description: "Address and branding fields.",
      label: "Contact",
      options: [
        { description: "Vendor address.", label: "Address", value: "address" },
        { description: "Badge name.", label: "Badge name", value: "badge.name" },
        {
          description: "Badge description.",
          label: "Badge description",
          value: "badge.description",
        },
      ],
    },
  ],
};

export const HumeActionSourcePathMap = Object.fromEntries(
  Object.entries(HumeActionSourceSchemaByEntityType).flatMap(([entityType, groups]) =>
    groups.flatMap((group) =>
      group.options.map((option) => [
        option.value,
        { entityType, group: group.label, label: option.label },
      ])
    )
  )
) as Record<string, { entityType: HumeActionEntityTypeEnum; group: string; label: string }>;

export const HumeActionSourceOptionsByEntityType = Object.fromEntries(
  Object.entries(HumeActionSourceSchemaByEntityType).map(([entityType, groups]) => [
    entityType,
    groups.map((group) => ({
      label: group.label,
      options: group.options.map((option) => ({
        label: option.label,
        value: option.value,
      })),
    })),
  ])
) as Record<
  HumeActionEntityTypeEnum,
  Array<{ label: string; options: Array<{ label: string; value: string }> }>
>;

export interface HumeActionMapping {
  _id: string;
  name: string;
  service: HumeService;
  entityType: HumeActionEntityTypeEnum;
  action: HumeActionEnum;
  channel: Channel;
  templateCode: string;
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
