import { PageLinks } from "./PageLinks";
 
export const PageTitles={

    // Dashboard
    [PageLinks.dashboard.list]:"Dashboard | Hyre",
    [PageLinks.dashboard.more]:"More | Hyre",
    "/user/profile/:userType/:id": "User Profile | Hyre",    

    // Delivery Type
    [PageLinks.deliveryType.list]:"Delivery Types | Setup | Hyre",
    [PageLinks.deliveryType.create]:"Create Delivery Type | Setup | Hyre",
    "/setup/delivery-type/edit/:id": "Edit Delivery Type | Setup | Hyre",

    // Badge
    [PageLinks.badge.list]:"Badges | Setup | Hyre",
    [PageLinks.badge.create]:"Create Badge | Setup | Hyre",
    "/setup/badge/edit/:id": "Edit Badge | Setup | Hyre",

    // Commodity
    [PageLinks.commodity.list]:"Commodities | Setup | Hyre",
    [PageLinks.commodity.create]:"Create Commodity | Setup | Hyre",
    "/setup/commodity/edit/:id": "Edit Commodity | Setup | Hyre",

     // Vendor
     [PageLinks.vendor.list]:"Vendors | Hyre",
     [PageLinks.vendor.create]:"Create Vendor | Vendor | Hyre",
     [PageLinks.vendor.courierRate]:"Edit Courier Rate | Vendor | Hyre",
    "/vendor/edit/:id": "Edit Vendor | Setup | Hyre",

    // Coupon
    [PageLinks.coupon.list]:"Coupons | Setup | Hyre",
    [PageLinks.coupon.create]:"Create Coupon | Setup | Hyre",
    "/setup/coupon/edit/:id": "Edit Coupon | Setup | Hyre",

    // Referral
    [PageLinks.referral.list]:"Referrals | Setup | Hyre",

    // Setup
    [PageLinks.setup.setting]:"Settings | Setup | Hyre",
    [PageLinks.setup.users]:"Users | Setup | Hyre",
    [PageLinks.setup.customers]:"Customers | Setup | Hyre",
    [PageLinks.setup.notifications]:"Notifications | Setup | Hyre",

    // Order
    [PageLinks.setup.shipmentRequest]:"Shipment Requests | Order | Hyre",
    [PageLinks.order.createFit]:"Create FIT Order | Order | Hyre",
    "/order/edit-fit/:id": "Edit FIT Order | Order | Hyre",
   
    // Activity
    [PageLinks.activity.list]:"Activities | Order | Hyre",
    [PageLinks.activity.waybillDetails]:"Waybill Details | Order | Hyre",
    "/order/activity/details/:id": "Activity Details | Order | Hyre",
    "/order/activity/:id": "Activity Details | Order | Hyre",
   
   // Support
  [PageLinks.support.list]: "Support | Order | Hyre",
  "/order/support/details": "Support Details | Order | Hyre",
  "/order/support": "Support Details | Order | Hyre", // query param based

  // KYC
  [PageLinks.kyc.list]: "KYC | Hyre",
  [PageLinks.kyc.my]: "My KYC | KYC | Hyre",
  [PageLinks.kyc.edit]: "Edit KYC | KYC | Hyre",
  "/kyc/edit/:id": "Edit KYC | KYC | Hyre",
  "/kyc/details/:id": "KYC Details | Hyre",
  "/kyc": "KYC Details | Hyre", // query param based

  // Wallet
  [PageLinks.wallet.transaction]: "Transactions | Wallet | Hyre",
  "/wallet/transactions/details/:id": "Transaction Details | Wallet | Hyre",
  [PageLinks.wallet.withdrawRequest]: "Withdraw Requests | Wallet | Hyre",
  [PageLinks.wallet.refund]: "Refunds | Wallet | Hyre",
  "/wallet/payment/status": "Payment Status | Hyre",

  // Auth
  [PageLinks.auth.login]: "Login | Hyre",
  [PageLinks.auth.loginOtpVerification]: "OTP Verification | Hyre",
};
    


