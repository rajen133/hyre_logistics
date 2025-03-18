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
    name: "Order",
    path: PageLinks.shipmentRequest.create,
    icon: AppIconType.ADD_BOX,
    showInMenu: true,
    canAccessBy: UserType.USER,
  },
  {
    name: "FIT",
    path: PageLinks.order.createFit,
    icon: AppIconType.ADD_BOX,
    showInMenu: true,
    canAccessBy: UserType.INTERNATIONAL_CARGO_VENDOR,
  },
  {
    name: "Parcel",
    path: PageLinks.activity.list,
    icon: AppIconType.PARCEL,
    showInMenu: true,
  },
  {
    name: "KYC",
    path: PageLinks.kyc.my,
    icon: AppIconType.KYC,
    showInMenu: true,
    canAccessBy: UserType.HYRE,
  },
  {
    name: "KYC Requests",
    path: PageLinks.kyc.list,
    icon: AppIconType.KYC,
    showInMenu: true,
    canAccessBy: UserType.HYRE,
  },
  {
    name: "Customer & Vendor Management",
    icon: AppIconType.CUSTOMER,
    children: [
      {
        name: "Manage Customer",
        description:
          "Maintain customer profiles, including contact details and account status.",
        path: PageLinks.deliveryType.list,
        canAccessBy: UserType.HYRE,
      },
      {
        name: "Manage Vendor",
        description:
          "Maintain vendor profiles, including contact details and account status.",
        path: PageLinks.vendor.list,
        canAccessBy: UserType.HYRE,
      },
      {
        name: "Manage Courier Rate",
        description:
          "Maintain vendor profiles, including contact details and account status.",
        path: PageLinks.vendor.courierRate,
        canAccessBy: UserType.HYRE,
      },
    ],
  },
  {
    name: "Wallet Management",
    icon: AppIconType.WALLET,
    children: [
      {
        name: "Manage Wallet",
        description:
          "Maintain customer profiles, including contact details and account status.",
        path: PageLinks.deliveryType.list,
        canAccessBy: UserType.HYRE,
      },
    ],
  },
  {
    name: "Logistics & Delivery Management",
    icon: AppIconType.LOGISTICS,
    children: [
      {
        name: "Coupon",
        description:
          "Configure and manage different delivery methods available for shipments.",
        path: PageLinks.coupon.list,
        canAccessBy: UserType.HYRE,
      },
      {
        name: "Delivery Type",
        description:
          "Configure and manage different delivery methods available for shipments.",
        path: PageLinks.deliveryType.list,
        canAccessBy: UserType.HYRE,
      },
      {
        name: "Badge",
        description: "Configure and manage different badge",
        path: PageLinks.badge.list,
        canAccessBy: UserType.HYRE,
      },
    ],
  },
];
