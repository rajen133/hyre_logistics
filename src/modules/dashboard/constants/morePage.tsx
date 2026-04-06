import React from "react";
import { UserType } from "interfaces";
import { PageLinks } from "constant";

export type MoreSectionKey = "financial" | "user-management" | "operations" | "configuration";

export type MoreSectionItem = {
  label: string;
  accessName?: string;
  path?: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  iconBackground: string;
  action?: "install";
  disabled?: boolean;
};

export type MoreSection = {
  key: MoreSectionKey;
  label: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  iconBackground: string;
  iconBackgroundActive: string;
  items: MoreSectionItem[];
};

export const shouldUseNewMoreDesign = (userType?: UserType) =>
  userType === UserType.HYRE || userType === UserType.INTERNATIONAL_CARGO_VENDOR;

export const MORE_SECTION_CONFIGS: MoreSection[] = [
  {
    key: "financial",
    label: "Finance",
    icon: FinancialIcon,
    iconBackground: "#ECFDF5",
    iconBackgroundActive: "#E9F1FF",
    items: [
      {
        label: "Transactions",
        path: PageLinks.wallet.transaction,
        icon: TransactionsIcon,
        iconBackground: "#E8F0FF",
      },
      {
        label: "withdraw Requests",
        accessName: "Withdraw Requests",
        path: PageLinks.wallet.withdrawRequest,
        icon: WithdrawIcon,
        iconBackground: "#FDECEC",
      },
      {
        label: "Refunds",
        path: PageLinks.wallet.refund,
        icon: RefundsIcon,
        iconBackground: "#FFF1E6",
      },
      {
        label: "Coupon",
        path: PageLinks.coupon.list,
        icon: CouponIcon,
        iconBackground: "#FCE7F3",
      },
    ],
  },
  {
    key: "user-management",
    label: "Users",
    icon: UserManagementIcon,
    iconBackground: "#EEF2FF",
    iconBackgroundActive: "#E9F1FF",
    items: [
      {
        label: "Manage Users",
        path: PageLinks.setup.users,
        icon: ManageUsersIcon,
        iconBackground: "#F3E8FF",
      },
      {
        label: "Manage Vendor",
        path: PageLinks.vendor.list,
        icon: ManageVendorIcon,
        iconBackground: "#DCFCE7",
      },
      {
        label: "Manage Customers",
        path: PageLinks.setup.customers,
        icon: ManageCustomersIcon,
        iconBackground: "#E0F2FE",
      },
    ],
  },
  {
    key: "operations",
    label: "Operations",
    icon: OperationsIcon,
    iconBackground: "#FFFBEB",
    iconBackgroundActive: "#E9F1FF",
    items: [
      {
        label: "Manage Courier Rate",
        path: PageLinks.vendor.courierRate,
        icon: CourierRateIcon,
        iconBackground: "#DCFCE7",
      },
      {
        label: "Delivery Type",
        path: PageLinks.deliveryType.list,
        icon: DeliveryTypeIcon,
        iconBackground: "#FFF1E6",
      },
      {
        label: "Manage Carrier",
        path: PageLinks.carrier.list,
        icon: CarrierIcon,
        iconBackground: "#F3E8FF",
      },
      {
        label: "Commodity",
        path: PageLinks.commodity.list,
        icon: CommodityIcon,
        iconBackground: "#ECFCCB",
      },
    ],
  },
  {
    key: "configuration",
    label: "Configuration",
    icon: ConfigurationIcon,
    iconBackground: "#DEEEFF",
    iconBackgroundActive: "#E9F1FF",
    items: [
      {
        label: "System Setting",
        path: PageLinks.setup.setting,
        icon: SystemSettingIcon,
        iconBackground: "#FCE7F3",
      },
      {
        label: "Restricted Groups",
        path: PageLinks.restrictedGroups.list,
        icon: RestrictedGroupsIcon,
        iconBackground: "#FDECEC",
      },
      {
        label: "Badge",
        path: PageLinks.badge.list,
        icon: BadgeIcon,
        iconBackground: "#FEF9C3",
      },
      {
        label: "Install App",
        action: "install",
        icon: InstallAppIcon,
        iconBackground: "#ECFEFF",
      },
    ],
  },
];

function FinancialIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M18 14C16.343 14 15 14.895 15 16C15 17.105 16.343 18 18 18C18 18 21 18.895 21 20C21 20 19.657 22 18 22M18 14C19.11 14 20.08 14.402 20.599 15M18 14V13M18 14V22M18 22V23M18 22C16.89 22 15.92 21.598 15.401 21M27 18C27 22.9672 22.9672 27 18 27C13.0328 27 9 22.9672 9 18C9 13.0328 13.0328 9 18 9C22.9672 9 27 13.0328 27 18Z"
        stroke="#059669"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function UserManagementIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M23 26H28V24C27.9999 22.722 27.1902 21.5844 25.9827 21.1658C24.7753 20.7471 23.4352 21.1394 22.644 22.143M23 26H13M23 26V24C23 23.344 22.874 22.717 22.644 22.143M22.644 22.143C21.8842 20.2443 20.0451 18.9993 18 18.9993C15.9549 18.9993 14.1158 20.2443 13.356 22.143M13 26H8V24C8.00009 22.722 8.80979 21.5844 10.0173 21.1658C11.2247 20.7471 12.5648 21.1394 13.356 22.143M13 26V24C13 23.344 13.126 22.717 13.356 22.143M21 13C21 14.6557 19.6557 16 18 16C16.3443 16 15 14.6557 15 13C15 11.3443 16.3443 10 18 10C19.6557 10 21 11.3443 21 13ZM13 16C13 17.1038 12.1038 18 11 18C9.89617 18 9 17.1038 9 16C9 14.8962 9.89617 14 11 14C12.1038 14 13 14.8962 13 16Z"
        stroke="#4F46E5"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function OperationsIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M19 16V9L10 20H17V27L26 16H19V16"
        stroke="#D97706"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ConfigurationIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M22.4444 20.1987C23.8956 20.1987 25.1311 21.1264 25.5889 22.4206H26.8889C27.1836 22.4206 27.4662 22.5377 27.6746 22.746C27.8829 22.9544 28 23.2369 28 23.5316C28 23.8262 27.8829 24.1088 27.6746 24.3172C27.4662 24.5255 27.1836 24.6425 26.8889 24.6425H25.5889C25.3593 25.293 24.9336 25.8563 24.3704 26.2548C23.8073 26.6532 23.1343 26.8672 22.4444 26.8672C21.7545 26.8672 21.0816 26.6532 20.5184 26.2548C19.9553 25.8563 19.5296 25.293 19.3 24.6425H9.11111C8.81643 24.6425 8.53381 24.5255 8.32544 24.3172C8.11706 24.1088 8 23.8262 8 23.5316C8 23.2369 8.11706 22.9544 8.32544 22.746C8.53381 22.5377 8.81643 22.4206 9.11111 22.4206H19.3C19.5299 21.7705 19.9557 21.2077 20.5189 20.8098C21.0821 20.4118 21.7548 20.1983 22.4444 20.1987ZM22.4444 22.4206C22.1498 22.4206 21.8671 22.5377 21.6588 22.746C21.4504 22.9544 21.3333 23.2369 21.3333 23.5316C21.3333 23.8262 21.4504 24.1088 21.6588 24.3172C21.8671 24.5255 22.1498 24.6425 22.4444 24.6425C22.7391 24.6425 23.0217 24.5255 23.2301 24.3172C23.4385 24.1088 23.5556 23.8262 23.5556 23.5316C23.5556 23.2369 23.4385 22.9544 23.2301 22.746C23.0217 22.5377 22.7391 22.4206 22.4444 22.4206ZM13.5556 13.5329C14.21 13.5329 14.85 13.7254 15.3957 14.0865C15.9414 14.4477 16.3688 14.9614 16.6244 15.5638L16.6989 15.7549H26.8889C27.1721 15.7552 27.4445 15.8636 27.6504 16.058C27.8563 16.2524 27.9803 16.518 27.9969 16.8007C28.0135 17.0834 27.9215 17.3617 27.7397 17.5789C27.5579 17.796 27.3001 17.9356 27.0189 17.969L26.8889 17.9768H16.7C16.476 18.6103 16.0657 19.1614 15.523 19.5578C14.9803 19.9542 14.3305 20.1773 13.6587 20.198C12.987 20.2187 12.3246 20.0359 11.7586 19.6736C11.1925 19.3113 10.7492 18.7865 10.4867 18.1679L10.4111 17.9768H9.11111C8.82791 17.9765 8.55552 17.868 8.34959 17.6737C8.14366 17.4793 8.01974 17.2136 8.00314 16.9309C7.98655 16.6483 8.07853 16.3699 8.26029 16.1528C8.44206 15.9356 8.69989 15.7961 8.98111 15.7626L9.11111 15.7549H10.4111C10.641 15.1048 11.0668 14.542 11.63 14.144C12.1932 13.7461 12.8659 13.5326 13.5556 13.5329ZM13.5556 15.7549C13.2609 15.7549 12.9783 15.8719 12.7699 16.0803C12.5615 16.2886 12.4444 16.5712 12.4444 16.8658C12.4444 17.1605 12.5615 17.443 12.7699 17.6514C12.9783 17.8597 13.2609 17.9768 13.5556 17.9768C13.8502 17.9768 14.1329 17.8597 14.3412 17.6514C14.5496 17.443 14.6667 17.1605 14.6667 16.8658C14.6667 16.5712 14.5496 16.2886 14.3412 16.0803C14.1329 15.8719 13.8502 15.7549 13.5556 15.7549ZM22.4444 6.86719C23.8956 6.86719 25.1311 7.79484 25.5889 9.08911H26.8889C27.1836 9.08911 27.4662 9.20615 27.6746 9.4145C27.8829 9.62285 28 9.90542 28 10.2001C28 10.4947 27.8829 10.7773 27.6746 10.9856C27.4662 11.194 27.1836 11.311 26.8889 11.311H25.5889C25.3593 11.9615 24.9336 12.5248 24.3704 12.9233C23.8073 13.3217 23.1343 13.5357 22.4444 13.5357C21.7545 13.5357 21.0816 13.3217 20.5184 12.9233C19.9553 12.5248 19.5296 11.9615 19.3 11.311H9.11111C8.81643 11.311 8.53381 11.194 8.32544 10.9856C8.11706 10.7773 8 10.4947 8 10.2001C8 9.90542 8.11706 9.62285 8.32544 9.4145C8.53381 9.20615 8.81643 9.08911 9.11111 9.08911H19.3C19.5299 8.43902 19.9557 7.87622 20.5189 7.47828C21.0821 7.08033 21.7548 6.86683 22.4444 6.86719ZM22.4444 9.08911C22.1498 9.08911 21.8671 9.20615 21.6588 9.4145C21.4504 9.62285 21.3333 9.90542 21.3333 10.2001C21.3333 10.4947 21.4504 10.7773 21.6588 10.9856C21.8671 11.194 22.1498 11.311 22.4444 11.311C22.7391 11.311 23.0217 11.194 23.2301 10.9856C23.4385 10.7773 23.5556 10.4947 23.5556 10.2001C23.5556 9.90542 23.4385 9.62285 23.2301 9.4145C23.0217 9.20615 22.7391 9.08911 22.4444 9.08911Z"
        fill="#2563EB"
      />
    </svg>
  );
}

function TransactionsIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect x="4" y="5" width="16" height="14" rx="2" stroke="#2563EB" strokeWidth="1.8" />
      <path d="M4 9H20" stroke="#2563EB" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8 14H11" stroke="#2563EB" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function WithdrawIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M12 4V15M12 15L8.5 11.5M12 15L15.5 11.5"
        stroke="#EF4444"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5 16.5V18C5 19.1046 5.89543 20 7 20H17C18.1046 20 19 19.1046 19 18V16.5"
        stroke="#EF4444"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function RefundsIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect x="4" y="6" width="12" height="8" rx="2" stroke="#FB923C" strokeWidth="1.8" />
      <path
        d="M8 18H17M17 18L14.5 15.5M17 18L14.5 20.5"
        stroke="#FB923C"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M7 10H13" stroke="#FB923C" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function CouponIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M8 6.5H16C16 7.88071 17.1193 9 18.5 9V15C17.1193 15 16 16.1193 16 17.5H8C8 16.1193 6.88071 15 5.5 15V9C6.88071 9 8 7.88071 8 6.5Z"
        stroke="#EC4899"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M12 8V16" stroke="#EC4899" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function ManageUsersIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M8.5 11C9.88071 11 11 9.88071 11 8.5C11 7.11929 9.88071 6 8.5 6C7.11929 6 6 7.11929 6 8.5C6 9.88071 7.11929 11 8.5 11Z"
        stroke="#4F46E5"
        strokeWidth="1.8"
      />
      <path
        d="M15.5 10C16.6046 10 17.5 9.10457 17.5 8C17.5 6.89543 16.6046 6 15.5 6C14.3954 6 13.5 6.89543 13.5 8C13.5 9.10457 14.3954 10 15.5 10Z"
        stroke="#4F46E5"
        strokeWidth="1.8"
      />
      <path
        d="M4.5 18C4.5 15.7909 6.29086 14 8.5 14H10.5C12.7091 14 14.5 15.7909 14.5 18"
        stroke="#4F46E5"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M14 14.5C15.724 14.8232 17 16.333 17 18"
        stroke="#4F46E5"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ManageVendorIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M5 10L6.5 6H17.5L19 10"
        stroke="#059669"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6 10H18V17C18 17.5523 17.5523 18 17 18H7C6.44772 18 6 17.5523 6 17V10Z"
        stroke="#059669"
        strokeWidth="1.8"
      />
      <path d="M9 13H9.01M15 13H15.01" stroke="#059669" strokeWidth="2" strokeLinecap="round" />
      <path d="M9 18V15H15V18" stroke="#059669" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function ManageCustomersIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M9 11C10.3807 11 11.5 9.88071 11.5 8.5C11.5 7.11929 10.3807 6 9 6C7.61929 6 6.5 7.11929 6.5 8.5C6.5 9.88071 7.61929 11 9 11Z"
        stroke="#06B6D4"
        strokeWidth="1.8"
      />
      <path
        d="M15.5 12C16.6046 12 17.5 11.1046 17.5 10C17.5 8.89543 16.6046 8 15.5 8C14.3954 8 13.5 8.89543 13.5 10C13.5 11.1046 14.3954 12 15.5 12Z"
        stroke="#06B6D4"
        strokeWidth="1.8"
      />
      <path
        d="M5 18C5 15.7909 6.79086 14 9 14H11C13.2091 14 15 15.7909 15 18"
        stroke="#06B6D4"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M15 15C16.2615 15.3027 17.2212 16.2893 17.5 17.5625"
        stroke="#06B6D4"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CourierRateIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M4 8H13V14H4V8Z" stroke="#16A34A" strokeWidth="1.8" />
      <path
        d="M13 10H17L19.5 12.5V14H13V10Z"
        stroke="#16A34A"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M8 17.5C8.82843 17.5 9.5 16.8284 9.5 16C9.5 15.1716 8.82843 14.5 8 14.5C7.17157 14.5 6.5 15.1716 6.5 16C6.5 16.8284 7.17157 17.5 8 17.5Z"
        stroke="#16A34A"
        strokeWidth="1.8"
      />
      <path
        d="M16 17.5C16.8284 17.5 17.5 16.8284 17.5 16C17.5 15.1716 16.8284 14.5 16 14.5C15.1716 14.5 14.5 15.1716 14.5 16C14.5 16.8284 15.1716 17.5 16 17.5Z"
        stroke="#16A34A"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function DeliveryTypeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M8 7V12H14"
        stroke="#F59E0B"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M14 9H17L19 11V12H14V9Z" stroke="#F59E0B" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="9" cy="16" r="1.5" stroke="#F59E0B" strokeWidth="1.8" />
      <circle cx="16" cy="16" r="1.5" stroke="#F59E0B" strokeWidth="1.8" />
      <path d="M5 7H8" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M4 10H7" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function CarrierIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M6 7H16L18 17H8L6 7Z" stroke="#8B5CF6" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9 17L8 20M16 17L17 20" stroke="#8B5CF6" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M7 10H17" stroke="#8B5CF6" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function CommodityIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <ellipse cx="9" cy="9" rx="4.5" ry="2.5" stroke="#64748B" strokeWidth="1.8" />
      <path
        d="M4.5 9V13C4.5 14.3807 6.51472 15.5 9 15.5C11.4853 15.5 13.5 14.3807 13.5 13V9"
        stroke="#64748B"
        strokeWidth="1.8"
      />
      <ellipse cx="15" cy="14.5" rx="4.5" ry="2.5" stroke="#64748B" strokeWidth="1.8" />
      <path
        d="M10.5 14.5V18.5C10.5 19.8807 12.5147 21 15 21C17.4853 21 19.5 19.8807 19.5 18.5V14.5"
        stroke="#64748B"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function SystemSettingIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M12 8.5C10.067 8.5 8.5 10.067 8.5 12C8.5 13.933 10.067 15.5 12 15.5C13.933 15.5 15.5 13.933 15.5 12C15.5 10.067 13.933 8.5 12 8.5Z"
        stroke="#F43F5E"
        strokeWidth="1.8"
      />
      <path
        d="M19 13.2V10.8L16.971 10.31C16.8037 9.75511 16.5274 9.23919 16.158 8.792L17.25 6.98L15.02 4.75L13.208 5.842C12.7608 5.47256 12.2449 5.19629 11.69 5.029L11.2 3H8.8L8.31 5.029C7.75511 5.19629 7.23919 5.47256 6.792 5.842L4.98 4.75L2.75 6.98L3.842 8.792C3.47256 9.23919 3.19629 9.75511 3.029 10.31L1 10.8V13.2L3.029 13.69C3.19629 14.2449 3.47256 14.7608 3.842 15.208L2.75 17.02L4.98 19.25L6.792 18.158C7.23919 18.5274 7.75511 18.8037 8.31 18.971L8.8 21H11.2L11.69 18.971C12.2449 18.8037 12.7608 18.5274 13.208 18.158L15.02 19.25L17.25 17.02L16.158 15.208C16.5274 14.7608 16.8037 14.2449 16.971 13.69L19 13.2Z"
        stroke="#F43F5E"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RestrictedGroupsIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M6 8H18" stroke="#EF4444" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M6 16H18" stroke="#EF4444" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="9" cy="8" r="2" fill="white" stroke="#EF4444" strokeWidth="1.8" />
      <circle cx="15" cy="16" r="2" fill="white" stroke="#EF4444" strokeWidth="1.8" />
    </svg>
  );
}

function BadgeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M8 11.5L12 7.5L16 11.5"
        stroke="#EAB308"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 11.5V15.5L12 13L16 15.5V11.5"
        stroke="#EAB308"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function InstallAppIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M12 4V14M12 14L8.5 10.5M12 14L15.5 10.5"
        stroke="#0EA5E9"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5 17V18C5 19.1046 5.89543 20 7 20H17C18.1046 20 19 19.1046 19 18V17"
        stroke="#0EA5E9"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
