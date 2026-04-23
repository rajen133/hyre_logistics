import type { ComponentType } from "react";
import { UserType } from "interfaces";
import type { IAccessRequirementConfig } from "interfaces/utils.interface";
import { ACCESS_REQUIREMENTS, PageLinks } from "constant";
import type { MoreIconProps } from "components/icons/more";
import {
  AlertIcon,
  AuditLogManagementIcon,
  BadgeManagementIcon,
  CommodityManagementIcon,
  ConfigurationManagementIcon,
  CouponManagementIcon,
  CustomerManagementIcon,
  DeliveryTypeManagementIcon,
  FinancialManagementIcon,
  InstallAppManagementIcon,
  LogoutManagementIcon,
  ManageCarrierIcon,
  ManageCourierRateIcon,
  ManageUsersIcon,
  OperationsManagementIcon,
  RefundManagementIcon,
  RestrictedGroupsManagementIcon,
  ServiceZoneManagementIcon,
  SystemSettingManagementIcon,
  TransactionManagementIcon,
  UserManagementIcon,
  VendorManagementIcon,
  WithdrawManagementIcon,
} from "components";

export type MoreSectionKey = "financial" | "user-management" | "operations" | "configuration";

export type MoreSectionItem = {
  label: string;
  accessRequirement?: IAccessRequirementConfig;
  path?: string;
  icon: ComponentType<MoreIconProps>;
  iconBackground: string;
  action?: "install" | "logout";
  disabled?: boolean;
  danger?: boolean;
};

export type MoreSection = {
  key: MoreSectionKey;
  label: string;
  icon: ComponentType<MoreIconProps>;
  iconBackground: string;
  iconBackgroundActive: string;
  items: MoreSectionItem[];
};

export const shouldUseNewMoreDesign = (userType?: UserType) =>
  userType === UserType.HYRE ||
  userType === UserType.INTERNATIONAL_CARGO_VENDOR ||
  userType === UserType.DOMESTIC_LOGISTIC_VENDOR;

export const MORE_SECTION_CONFIGS: MoreSection[] = [
  {
    key: "financial",
    label: "Financial Management",
    icon: FinancialManagementIcon,
    iconBackground: "#ECFDF5",
    iconBackgroundActive: "#E9F1FF",
    items: [
      {
        label: "Transactions",
        path: PageLinks.wallet.transaction,
        accessRequirement: ACCESS_REQUIREMENTS.walletTransactions,
        icon: TransactionManagementIcon,
        iconBackground: "#E8F0FF",
      },
      {
        label: "Withdraw Requests",
        path: PageLinks.wallet.withdrawRequest,
        accessRequirement: ACCESS_REQUIREMENTS.withdrawRequests,
        icon: WithdrawManagementIcon,
        iconBackground: "#FDECEC",
      },
      {
        label: "Refunds",
        path: PageLinks.wallet.refund,
        accessRequirement: ACCESS_REQUIREMENTS.refunds,
        icon: RefundManagementIcon,
        iconBackground: "#FFF1E6",
      },
      {
        label: "Coupon",
        path: PageLinks.coupon.list,
        accessRequirement: ACCESS_REQUIREMENTS.coupon,
        icon: CouponManagementIcon,
        iconBackground: "#FCE7F3",
      },
    ],
  },
  {
    key: "user-management",
    label: "User Management",
    icon: UserManagementIcon,
    iconBackground: "#EEF2FF",
    iconBackgroundActive: "#E9F1FF",
    items: [
      {
        label: "Manage Roles",
        path: PageLinks.setup.roles,
        accessRequirement: ACCESS_REQUIREMENTS.roleManagement,
        icon: ManageUsersIcon,
        iconBackground: "#EDE9FE",
      },
      {
        label: "Manage Users",
        path: PageLinks.setup.users,
        accessRequirement: ACCESS_REQUIREMENTS.userManagement,
        icon: ManageUsersIcon,
        iconBackground: "#F3E8FF",
      },
      {
        label: "Manage Vendor",
        path: PageLinks.vendor.list,
        accessRequirement: ACCESS_REQUIREMENTS.vendorManagement,
        icon: VendorManagementIcon,
        iconBackground: "#DCFCE7",
      },
      {
        label: "Manage Customers",
        path: PageLinks.setup.customers,
        accessRequirement: ACCESS_REQUIREMENTS.customers,
        icon: CustomerManagementIcon,
        iconBackground: "#E0F2FE",
      },
    ],
  },
  {
    key: "operations",
    label: "Operations",
    icon: OperationsManagementIcon,
    iconBackground: "#FFFBEB",
    iconBackgroundActive: "#E9F1FF",
    items: [
      {
        label: "Manage Courier Rate",
        path: PageLinks.vendor.courierRate,
        accessRequirement: ACCESS_REQUIREMENTS.courierRate,
        icon: ManageCourierRateIcon,
        iconBackground: "#DCFCE7",
      },
      {
        label: "Validity Alerts",
        path: PageLinks.vendor.courierRateValidityAlert,
        accessRequirement: ACCESS_REQUIREMENTS.courierRate,
        icon: AlertIcon,
        iconBackground: "#FEF3C7",
      },
      {
        label: "Delivery Type",
        path: PageLinks.deliveryType.list,
        accessRequirement: ACCESS_REQUIREMENTS.deliveryType,
        icon: DeliveryTypeManagementIcon,
        iconBackground: "#FFF1E6",
      },
      {
        label: "Manage Carrier",
        path: PageLinks.carrier.list,
        accessRequirement: ACCESS_REQUIREMENTS.carrier,
        icon: ManageCarrierIcon,
        iconBackground: "#F3E8FF",
      },
      {
        label: "Commodity",
        path: PageLinks.commodity.list,
        accessRequirement: ACCESS_REQUIREMENTS.commodity,
        icon: CommodityManagementIcon,
        iconBackground: "#ECFCCB",
      },
      {
        label: "Service Zone",
        path: PageLinks.deliveryLocation.list,
        accessRequirement: ACCESS_REQUIREMENTS.serviceZone,
        icon: ServiceZoneManagementIcon,
        iconBackground: "#E0F2FE",
      },
    ],
  },
  {
    key: "configuration",
    label: "Configuration",
    icon: ConfigurationManagementIcon,
    iconBackground: "#DEEEFF",
    iconBackgroundActive: "#E9F1FF",
    items: [
      {
        label: "System Settings",
        path: PageLinks.setup.setting,
        accessRequirement: ACCESS_REQUIREMENTS.systemSettings,
        icon: SystemSettingManagementIcon,
        iconBackground: "#FCE7F3",
      },
      {
        label: "Audit Log",
        path: PageLinks.setup.auditLog,
        accessRequirement: {
          userTypes: [UserType.HYRE, UserType.INTERNATIONAL_CARGO_VENDOR],
        },
        icon: AuditLogManagementIcon,
        iconBackground: "#EEF2FF",
      },
      {
        label: "Restricted Groups",
        path: PageLinks.restrictedGroups.list,
        accessRequirement: ACCESS_REQUIREMENTS.restrictedGroup,
        icon: RestrictedGroupsManagementIcon,
        iconBackground: "#FDECEC",
      },
      {
        label: "Badge",
        path: PageLinks.badge.list,
        accessRequirement: ACCESS_REQUIREMENTS.badge,
        icon: BadgeManagementIcon,
        iconBackground: "#FEF9C3",
      },
      {
        label: "Install App",
        action: "install",
        icon: InstallAppManagementIcon,
        iconBackground: "#ECFEFF",
      },
      {
        label: "Logout",
        action: "logout",
        icon: LogoutManagementIcon,
        iconBackground: "#FEE2E2",
        danger: true,
      },
    ],
  },
];
