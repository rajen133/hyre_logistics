import {
  GeneralStatusEnum,
  IAddress,
  PackageStatusEnum,
  SupportChatStatusEnum,
} from "interfaces";

export function capitalizeFirstLetter(str: string) {
  if (!str) return ""; // Handle empty or undefined input
  // Remove underscores and capitalize first letter
  str = str.replace(/_/g, " ");
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

export const StatusColor = {
  [GeneralStatusEnum.CANCELLED]: "#F44336",
  [GeneralStatusEnum.DONE]: "#4CAF50",
  [GeneralStatusEnum.PENDING]: "#FFC107",
  [GeneralStatusEnum.AMBIGUOUS]: "#673AB7",
};
export function getPackageStatusColor(status: PackageStatusEnum): string {
  const statusColors: Record<PackageStatusEnum, string> = {
    // Initial Inquiry & Order
    [PackageStatusEnum.SHIPMENT_QUERY]: "#FFC107", // Amber
    [PackageStatusEnum.SHIPMENT_ORDERED]: "#FF9800", // Orange

    // Acceptance by Hyre & Vendor
    [PackageStatusEnum.SHIPMENT_ACCEPTED_HYRE]: "#4CAF50", // Green
    [PackageStatusEnum.SHIPMENT_ACCEPTED_VENDOR]: "#8BC34A", // Light Green

    // Pickup & Official Booking
    [PackageStatusEnum.SHIPMENT_PICKUP_ASSIGN]: "#03A9F4", // Light Blue
    [PackageStatusEnum.SHIPMENT_DROPPED]: "#2196F3", // Blue
    [PackageStatusEnum.SHIPMENT_BOOKED]: "#3F51B5", // Indigo

    // Warehousing & Forwarding
    [PackageStatusEnum.IN_WAREHOUSE_FACILITY]: "#673AB7", // Deep Purple
    [PackageStatusEnum.SHIPMENT_DISPATCHED_TO_FORWARDER]: "#9C27B0", // Purple

    // Customs Clearance
    [PackageStatusEnum.SHIPMENT_UNDER_CUSTOM_CLEARANCE]: "#E91E63", // Pink
    [PackageStatusEnum.SHIPMENT_IN_CUSTOMS_WAREHOUSE]: "#F44336", // Red
    [PackageStatusEnum.SHIPMENT_DEPARTED]: "#FF5722", // Deep Orange

    // Departure & Transit
    [PackageStatusEnum.SHIPMENT_IN_TRANSIT]: "#795548", // Brown
    [PackageStatusEnum.SHIPMENT_DEPARTED_TRANSIT]: "#607D8B", // Blue Grey

    // Arrival & Destination Processing
    [PackageStatusEnum.SHIPMENT_ARRIVED_DESTINATION]: "#009688", // Teal
    [PackageStatusEnum.SHIPMENT_UNDER_DESTINATION_CUSTOMS_CLEARANCE]: "#00BCD4", // Cyan
    [PackageStatusEnum.SHIPMENT_IN_DESTINATION_WAREHOUSE]: "#4CAF50", // Green

    // Final Delivery Stages
    [PackageStatusEnum.OUT_FOR_DELIVERY]: "#CDDC39", // Lime
    [PackageStatusEnum.SHIPMENT_DELIVERED]: "#8BC34A", // Light Green

    // Rejections & Cancellations
    [PackageStatusEnum.REJECTED_HYRE]: "#F44336", // Red
    [PackageStatusEnum.REJECTED_VENDOR]: "#E91E63", // Pink
    [PackageStatusEnum.CANCELLED]: "#9E9E9E", // Grey
  };

  return statusColors[status] || "#000000"; // Default to black if status is unknown
}

const invalidTransitions: Record<
  SupportChatStatusEnum,
  SupportChatStatusEnum[]
> = {
  [SupportChatStatusEnum.OPEN]: [
    SupportChatStatusEnum.COMPLETED,
    SupportChatStatusEnum.ARCHIVED,
    SupportChatStatusEnum.BLOCKED,
  ],
  [SupportChatStatusEnum.BLOCKED]: [
    SupportChatStatusEnum.COMPLETED,
    SupportChatStatusEnum.ARCHIVED,
    SupportChatStatusEnum.OPEN,
  ],
  [SupportChatStatusEnum.COMPLETED]: [SupportChatStatusEnum.BLOCKED],
  [SupportChatStatusEnum.ARCHIVED]: [
    SupportChatStatusEnum.OPEN,
    SupportChatStatusEnum.BLOCKED,
    SupportChatStatusEnum.COMPLETED,
  ],
};

export const commaSeparator = (number: number) => {
  return number?.toLocaleString("en-IN");
};

export const getAddressHandler = (address: IAddress) => {
  return [address?.street, address?.city, address?.postalCode, address?.county]
    ?.filter((e) => e)
    ?.join(", ");
};
export const calcVolumetricWeight = (l?: number, b?: number, h?: number) => {
  return (l * b * h || 0) / 5000;
};
