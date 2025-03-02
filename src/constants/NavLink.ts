import { AppIconType, INavigationItem } from "interfaces";
import { PageLinks } from "./PageLinks";

export const NavLink: INavigationItem[] = [
  {
    name: "Home",
    path: PageLinks.dashboard.list,
    icon: AppIconType.HOME,
    showInMenu: true,
  },
  {
    name: "Parcel",
    path: PageLinks.parcel.list,
    icon: AppIconType.PARCEL,
    showInMenu: true,
  },
  {
    name: "KYC",
    path: PageLinks.kyc.list,
    icon: AppIconType.KYC,
    showInMenu: true,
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
      },
      {
        name: "Manage Vendor",
        description:
          "Maintain vendor profiles, including contact details and account status.",
        path: PageLinks.vendor.list,
      },
      {
        name: "Manage Courier Rate",
        description:
          "Maintain vendor profiles, including contact details and account status.",
        path: PageLinks.vendor.courierRate,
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
      },
    ],
  },
  {
    name: "Logistics & Delivery Management",
    icon: AppIconType.LOGISTICS,
    children: [
      {
        name: "Delivery Type",
        description:
          "Configure and manage different delivery methods available for shipments.",
        path: PageLinks.deliveryType.list,
      },
      {
        name: "Badge",
        description: "Configure and manage different badge",
        path: PageLinks.badge.list,
      },
    ],
  },
];
