import { AppIconType, INavigationItem, UserType } from "interfaces";
import { PageLinks } from "./PageLinks";

export const NavLink: INavigationItem[] = [
  {
    name: "Home",
    path: PageLinks.dashboard.list,
    icon: AppIconType.HOME,
    showInMenu: true,
  },
  {
    name: "Activity",
    path: PageLinks.activity.list,
    icon: AppIconType.PARCEL,
    showInMenu: true,
    canAccessBy: [UserType.USER],
  },
  {
    name: "Orders",
    path: PageLinks.activity.list,
    icon: AppIconType.PARCEL,
    showInMenu: true,
    canAccessBy: [UserType.HYRE, UserType.INTERNATIONAL_CARGO_VENDOR],
  },
  {
    name: "New",
    path: PageLinks.shipmentRequest.create,
    icon: AppIconType.ADD_BOX,
    showInMenu: true,
    canAccessBy: UserType.USER,
  },
  // {
  //   name: "Notifications",
  //   path: PageLinks.notification.list,
  //   icon: AppIconType.NOTIFICATION,
  //   showInMenu: false,
  // },

  {
    name: "Support",
    path: PageLinks.support.list,
    icon: AppIconType.SUPPORT,
    showInMenu: true,
    canAccessBy: [
      UserType.USER,
      UserType.INTERNATIONAL_CARGO_VENDOR,
      UserType.HYRE,
    ],
  },

  {
    name: "Transactions",
    icon: AppIconType.WALLET,
    path: PageLinks.wallet.transaction,
    showInMenu: false,
  },
  {
    name: "FIT",
    path: PageLinks.order.createFit,
    icon: AppIconType.ADD_BOX,
    showInMenu: true,
    canAccessBy: UserType.INTERNATIONAL_CARGO_VENDOR,
  },
  {
    name: "KYC Requests",
    path: PageLinks.kyc.list,
    icon: AppIconType.KYC,
    showInMenu: true,
    canAccessBy: UserType.HYRE,
  },
  // {
  //   name: "Manage Users",
  //   path: PageLinks.users.list,
  //   canAccessBy: UserType.HYRE,
  //   icon: AppIconType.USER,
  // },
  // {
  //   name: "Manage Customers",
  //   path: PageLinks.customers.list,
  //   canAccessBy: UserType.HYRE,
  //   icon: AppIconType.CUSTOMER,
  // },
  // {
  //   name: "Manage Vendor",
  //   path: PageLinks.vendor.list,
  //   canAccessBy: UserType.HYRE,
  //   icon: AppIconType.VENDOR,
  // },
  {
    name: "Withdraw Requests",
    path: PageLinks.wallet.withdrawRequest,
    icon: AppIconType.WITHDRAW,
  },
  // {
  //   name: "Manage Courier Rate",
  //   path: PageLinks.vendor.courierRate,
  //   canAccessBy: UserType.HYRE,
  //   icon: AppIconType.COURIER_RATE,
  // },
  // {
  //   name: "Coupon",
  //   path: PageLinks.coupon.list,
  //   canAccessBy: UserType.HYRE,
  //   icon: AppIconType.COUPON,
  // },
  // {
  //   name: "Delivery Type",
  //   path: PageLinks.deliveryType.list,
  //   canAccessBy: UserType.HYRE,
  //   icon: AppIconType.DELIVERY_TYPE,
  // },
  // {
  //   name: "Badge",
  //   path: PageLinks.badge.list,
  //   canAccessBy: UserType.HYRE,
  //   icon: AppIconType.BADGE,
  // },
  // {
  //   name: "Commodity",
  //   path: PageLinks.commodity.list,
  //   canAccessBy: UserType.HYRE,
  //   icon: AppIconType.COMMODITY,
  // },
  // {
  //   name: "My KYC",
  //   path: PageLinks.kyc.my,
  //   icon: AppIconType.KYC,
  //   canAccessBy: UserType.USER,
  // },
  // {
  //   name: "Refer Friend",
  //   path: PageLinks.referral.list,
  //   canAccessBy: UserType.USER,
  //   icon: AppIconType.REFERRAL,
  // },
];
