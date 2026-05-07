import { PageLinks } from "./PageLinks";

export const PageTitles = {
  // Dashboard
  [PageLinks.dashboard.list]: "Dashboard | Hyre",
  [PageLinks.dashboard.more]: "More | Hyre",
  "/user/profile/:userType/:id": "User Profile | Hyre",

  // Delivery Type
  [PageLinks.deliveryType.list]: "Delivery Types | Settings | Hyre",
  [PageLinks.deliveryType.create]: "Create Delivery Type | Settings | Hyre",
  "/setup/delivery-type/edit/:id": "Edit Delivery Type | Settings | Hyre",

  // Badge
  [PageLinks.badge.list]: "Badges | Settings | Hyre",
  [PageLinks.badge.create]: "Create Badge | Settings | Hyre",
  "/setup/badge/edit/:id": "Edit Badge | Settings | Hyre",

  // Carrier
  [PageLinks.carrier.list]: "Carriers | Settings | Hyre",
  [PageLinks.carrier.create]: "Create Carrier | Settings | Hyre",
  "/setup/carrier/edit/:id": "Edit Carrier | Settings | Hyre",

  // Commodity
  [PageLinks.commodity.list]: "Commodities | Settings | Hyre",
  [PageLinks.commodity.create]: "Create Commodity | Settings | Hyre",
  "/setup/commodity/edit/:id": "Edit Commodity | Settings | Hyre",

  // Vendor
  [PageLinks.vendor.list]: "Vendors | Hyre",
  [PageLinks.vendor.create]: "Create Vendor | Vendor | Hyre",
  [PageLinks.vendor.courierRate]: "Edit Courier Rate | Vendor | Hyre",
  [PageLinks.vendor.ratePriority]: "Rate Priority | Vendor | Hyre",
  "/vendor/edit/:id": "Edit Vendor | Settings | Hyre",

  // Coupon
  [PageLinks.coupon.list]: "Coupons | Settings | Hyre",
  [PageLinks.coupon.create]: "Create Coupon | Settings | Hyre",
  "/setup/coupon/edit/:id": "Edit Coupon | Settings | Hyre",

  // Referral
  [PageLinks.referral.list]: "Refer A Friend | Hyre",

  // Settings
  [PageLinks.setup.setting]: "Settings | Hyre",
  [PageLinks.setup.auditLog]: "Audit Log | Hyre",
  [PageLinks.setup.roles]: "Roles & Permissions | Hyre",
  "/setup/roles/create": "Create Role | Hyre",
  "/setup/roles/view/:id": "View Role | Hyre",
  "/setup/roles/edit/:id": "Edit Role | Hyre",
  [PageLinks.setup.users]: "Users | Hyre",
  [PageLinks.setup.customers]: "Customers | Hyre",
  [PageLinks.setup.notifications]: "Notifications | Hyre",

  // Order
  [PageLinks.setup.shipmentRequest]: "Shipment Requests | Order | Hyre",
  [PageLinks.order.createFit]: "Create FIT | Order | Hyre",
  "/order/edit-fit/:id": "Edit FIT | Order | Hyre",

  // Activity
  [PageLinks.activity.list]: "Activities | Hyre",
  [PageLinks.activity.waybillDetails]: "Track Order | Hyre",
  "/order/activity/details/:id": "Activity Details | Hyre",
  "/order/activity/:id": "Activity Details | Hyre",

  // Support
  [PageLinks.support.list]: "Support | Hyre",
  "/order/support/details": "Support Details | Hyre",
  "/order/support": "Support Details | Hyre", // query param based

  // KYC
  [PageLinks.kyc.list]: "KYC | Hyre",
  [PageLinks.kyc.my]: "My KYC | Hyre",
  [PageLinks.kyc.edit]: "Edit KYC | Hyre",
  "/kyc/edit/:id": "Edit KYC | Hyre",
  "/kyc/details/:id": "KYC Details | Hyre",
  "/kyc": "KYC Details | Hyre", // query param based

  // Wallet
  [PageLinks.wallet.transaction]: "Transactions | Hyre",
  "/wallet/transactions/details/:id": "Transaction Details | Hyre",
  [PageLinks.wallet.withdrawRequest]: "Withdraw Requests | Hyre",
  "/wallet/withdraw-requests/details/:id": "Withdraw Request Details | Hyre",
  [PageLinks.wallet.refund]: "Refunds | Hyre",
  "/wallet/payment/status": "Payment Status | Hyre",

  // Auth
  [PageLinks.auth.login]: "Hyre",
  [PageLinks.auth.loginOtpVerification]: "Login | Hyre",
  [PageLinks.auth.googleLoginFailed]: "Login Failed | Hyre",

  // Apps
  [PageLinks.apps.root]: "Apps | Hyre",

  // HUME
  [PageLinks.hume.dashboard]: "HUME Dashboard | Hyre",
  [PageLinks.hume.contactLists]: "Contact Lists | HUME | Hyre",
  [PageLinks.hume.contactListCreate]: "Create Contact List | HUME | Hyre",
  "/apps/hume/contact-lists/:id": "Contact List Detail | HUME | Hyre",
  "/apps/hume/contact-lists/:id/edit": "Edit Contact List | HUME | Hyre",
  "/apps/hume/contact-lists/:id/segments/create": "Create Segment | HUME | Hyre",
  "/apps/hume/contact-lists/:listId/segments/:segmentId": "Segment Detail | HUME | Hyre",
  [PageLinks.hume.campaign]: "Campaigns | HUME | Hyre",
  [PageLinks.hume.campaignCreate]: "Create Campaign | HUME | Hyre",
  [PageLinks.hume.actions]: "Actions | HUME | Hyre",
  [PageLinks.hume.actionsCreate]: "Create Action | HUME | Hyre",
  "/apps/hume/actions/:id/edit": "Edit Action | HUME | Hyre",
  [PageLinks.hume.template]: "Templates | HUME | Hyre",
  [PageLinks.hume.templateCreate]: "Create Template | HUME | Hyre",
  "/apps/hume/template/create/email": "Create Email Template | HUME | Hyre",
  "/apps/hume/template/create/sms": "Create SMS Template | HUME | Hyre",
  "/apps/hume/template/:id": "Template Detail | HUME | Hyre",
  "/apps/hume/template/:id/edit": "Edit Template | HUME | Hyre",
  [PageLinks.hume.settings]: "Settings | HUME | Hyre",
  [PageLinks.hume.senderAddress]: "Sender Addresses | HUME | Hyre",
  [PageLinks.hume.usage]: "Usage | HUME | Hyre",
  [PageLinks.hume.reports]: "Reports | HUME | Hyre",
};
