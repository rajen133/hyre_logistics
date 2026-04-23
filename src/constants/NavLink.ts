import { AppIconType, INavigationItem } from "interfaces";
import { ACCESS_REQUIREMENTS } from "./accessRequirements";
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
    accessRequirement: ACCESS_REQUIREMENTS.userOnly,
  },
  {
    name: "Orders",
    path: PageLinks.activity.list,
    icon: AppIconType.PARCEL,
    showInMenu: true,
    accessRequirement: ACCESS_REQUIREMENTS.orderManagement,
  },
  {
    name: "New",
    path: PageLinks.setup.shipmentRequest,
    icon: AppIconType.ADD_BOX,
    showInMenu: true,
    accessRequirement: ACCESS_REQUIREMENTS.userOnly,
  },
  {
    name: "Support",
    path: PageLinks.support.list,
    icon: AppIconType.SUPPORT,
    showInMenu: true,
    accessRequirement: ACCESS_REQUIREMENTS.support,
  },

  {
    name: "Transactions",
    icon: AppIconType.WALLET,
    path: PageLinks.wallet.transaction,
    showInMenu: false,
    accessRequirement: ACCESS_REQUIREMENTS.walletTransactions,
  },
  {
    name: "FIT",
    path: PageLinks.order.createFit,
    icon: AppIconType.ADD_BOX,
    showInMenu: true,
    accessRequirement: ACCESS_REQUIREMENTS.fitCreate,
  },
  {
    name: "KYC Requests",
    path: PageLinks.kyc.list,
    icon: AppIconType.KYC,
    showInMenu: true,
    accessRequirement: ACCESS_REQUIREMENTS.kycManagement,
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
    accessRequirement: ACCESS_REQUIREMENTS.withdrawRequests,
  },
  {
    name: "Refunds",
    path: PageLinks.wallet.refund,
    accessRequirement: ACCESS_REQUIREMENTS.refunds,
    icon: AppIconType.REFUND,
  },

  {
    name: "Manage Courier Rate",
    path: PageLinks.vendor.courierRate,
    accessRequirement: ACCESS_REQUIREMENTS.courierRate,
    icon: AppIconType.COURIER_RATE,
  },
  {
    name: "Manage Roles",
    path: PageLinks.setup.roles,
    accessRequirement: ACCESS_REQUIREMENTS.roleManagement,
    icon: AppIconType.CUSTOMER,
  },
  {
    name: "Manage Users",
    path: PageLinks.setup.users,
    accessRequirement: ACCESS_REQUIREMENTS.userManagement,
    icon: AppIconType.CUSTOMER,
  },
  {
    name: "System Settings",
    path: PageLinks.setup.setting,
    accessRequirement: ACCESS_REQUIREMENTS.systemSettings,
    icon: AppIconType.SETTING,
  },
  {
    name: "Manage Vendor",
    path: PageLinks.vendor.list,
    accessRequirement: ACCESS_REQUIREMENTS.vendorManagement,
    icon: AppIconType.VENDOR,
  },
  {
    name: "Manage Customers",
    path: PageLinks.setup.customers,
    accessRequirement: ACCESS_REQUIREMENTS.customers,
    icon: AppIconType.CUSTOMER,
  },
  {
    name: "Coupon",
    path: PageLinks.coupon.list,
    accessRequirement: ACCESS_REQUIREMENTS.coupon,
    icon: AppIconType.COUPON,
  },
  {
    name: "Delivery Type",
    path: PageLinks.deliveryType.list,
    accessRequirement: ACCESS_REQUIREMENTS.deliveryType,
    icon: AppIconType.DELIVERY_TYPE,
  },
  {
    name: "Badge",
    path: PageLinks.badge.list,
    accessRequirement: ACCESS_REQUIREMENTS.badge,
    icon: AppIconType.BADGE,
  },
  {
    name: "Manage Carrier",
    path: PageLinks.carrier.list,
    accessRequirement: ACCESS_REQUIREMENTS.carrier,
    icon: AppIconType.LOGISTICS,
  },
  {
    name: "Commodity",
    path: PageLinks.commodity.list,
    accessRequirement: ACCESS_REQUIREMENTS.commodity,
    icon: AppIconType.COMMODITY,
  },
  {
    name: "Service Zone",
    path: PageLinks.deliveryLocation.list,
    accessRequirement: ACCESS_REQUIREMENTS.serviceZone,
    icon: AppIconType.LOCATION,
  },
  {
    name: "Restricted Groups",
    path: PageLinks.restrictedGroups.list,
    accessRequirement: ACCESS_REQUIREMENTS.restrictedGroup,
    icon: AppIconType.CONFIGURE,
  },
  {
    name: "My KYC",
    path: PageLinks.kyc.my,
    icon: AppIconType.KYC,
    accessRequirement: ACCESS_REQUIREMENTS.myKyc,
  },
  {
    name: "Refer Friend",
    path: PageLinks.referral.list,
    accessRequirement: ACCESS_REQUIREMENTS.referralUser,
    icon: AppIconType.REFERRAL,
  },
  {
    name: "Apps",
    path: PageLinks.apps.root,
    icon: AppIconType.APPS,
    showInMenu: false,
    accessRequirement: ACCESS_REQUIREMENTS.apps,
  },
];
