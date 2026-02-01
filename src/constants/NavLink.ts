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
    path: PageLinks.setup.shipmentRequest,
    icon: AppIconType.ADD_BOX,
    showInMenu: true,
    canAccessBy: UserType.USER,
  },
  {
    name: "Support",
    path: PageLinks.support.list,
    icon: AppIconType.SUPPORT,
    showInMenu: true,
    canAccessBy: [UserType.USER, UserType.INTERNATIONAL_CARGO_VENDOR, UserType.HYRE],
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
  {
    name: "More",
    path: PageLinks.dashboard.more,
    icon: AppIconType.MORE_MENU,
    showInMenu: true,
    hideFromMenuInSmScreen: true,
  },
  {
    name: "Withdraw Requests",
    path: PageLinks.wallet.withdrawRequest,
    icon: AppIconType.WITHDRAW,
  },
  {
    name: "Refunds",
    path: PageLinks.wallet.refund,
    canAccessBy: [UserType.HYRE],
    icon: AppIconType.REFUND,
  },

  {
    name: "Manage Courier Rate",
    path: PageLinks.vendor.courierRate,
    canAccessBy: [UserType.HYRE],
    icon: AppIconType.COURIER_RATE,
  },
  {
    name: "Manage Users",
    path: PageLinks.setup.users,
    canAccessBy: UserType.HYRE,
    icon: AppIconType.CUSTOMER,
  },
  {
    name: "System Setting",
    path: PageLinks.setup.setting,
    canAccessBy: UserType.HYRE,
    icon: AppIconType.SETTING,
  },
  {
    name: "Manage Vendor",
    path: PageLinks.vendor.list,
    canAccessBy: UserType.HYRE,
    icon: AppIconType.VENDOR,
  },
  {
    name: "Manage Customers",
    path: PageLinks.setup.customers,
    canAccessBy: UserType.HYRE,
    icon: AppIconType.CUSTOMER,
  },
  {
    name: "Coupon",
    path: PageLinks.coupon.list,
    canAccessBy: UserType.HYRE,
    icon: AppIconType.COUPON,
  },
  {
    name: "Delivery Type",
    path: PageLinks.deliveryType.list,
    canAccessBy: UserType.HYRE,
    icon: AppIconType.DELIVERY_TYPE,
  },
  {
    name: "Badge",
    path: PageLinks.badge.list,
    canAccessBy: UserType.HYRE,
    icon: AppIconType.BADGE,
  },
  {
    name: "Manage Carrier",
    path: PageLinks.carrier.list,
    canAccessBy: UserType.HYRE,
    icon: AppIconType.LOGISTICS,
  },
  {
    name: "Commodity",
    path: PageLinks.commodity.list,
    canAccessBy: UserType.HYRE,
    icon: AppIconType.COMMODITY,
  },
  {
    name: "Restricted Groups",
    path: PageLinks.restrictedGroups.list,
    canAccessBy: UserType.HYRE,
    icon: AppIconType.CONFIGURE,
  },
  {
    name: "My KYC",
    path: PageLinks.kyc.my,
    icon: AppIconType.KYC,
    canAccessBy: UserType.USER,
  },
  {
    name: "Refer Friend",
    path: PageLinks.referral.list,
    canAccessBy: UserType.USER,
    icon: AppIconType.REFERRAL,
  },
  // {
  //   name: "Apps",
  //   path: PageLinks.apps.root,
  //   icon: AppIconType.APPS,
  //   showInMenu: false,
  //   canAccessBy: UserType.HYRE,
  // },
];
