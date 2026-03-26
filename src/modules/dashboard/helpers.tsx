import { PackageStatusEnum } from "interfaces";
import { capitalizeFirstLetter } from "utils";

export interface IHomeActiveShipment {
  packageId: string;
  activityId?: string;
  wayBillNumber: string;
  vendor?: {
    name?: string;
    logo?: string;
    displayPicture?: string;
  };
  source: string;
  destination: string;
  sourceCountry: string;
  destinationCountry: string;
  status: PackageStatusEnum;
  statusOrder: number;
  nextStatus?: PackageStatusEnum;
  updatedAt: string;
  createdAt: string;
  latestUpdate?: {
    status: PackageStatusEnum;
    remarks?: string;
    location?: string;
    actionAt?: string;
  };
}

const ACTIVE_STATUS_MAX_ORDER = 30;

const ACTIVE_SHIPMENT_STATUS_LABELS: Record<PackageStatusEnum, string> = {
  [PackageStatusEnum.SHIPMENT_QUERY]: "Inquiry",
  [PackageStatusEnum.SHIPMENT_ORDERED]: "Ordered",
  [PackageStatusEnum.SHIPMENT_ACCEPTED_HYRE]: "Hyre accepted",
  [PackageStatusEnum.SHIPMENT_ACCEPTED_VENDOR]: "Vendor accepted",
  [PackageStatusEnum.SHIPMENT_PICKUP_ASSIGN]: "Pickup set",
  [PackageStatusEnum.SHIPMENT_DROPPED]: "Picked up",
  [PackageStatusEnum.SHIPMENT_BOOKED]: "Booked",
  [PackageStatusEnum.IN_WAREHOUSE_FACILITY]: "Warehouse",
  [PackageStatusEnum.SHIPMENT_DISPATCHED_TO_FORWARDER]: "Dispatched",
  [PackageStatusEnum.SHIPMENT_UNDER_CUSTOM_CLEARANCE]: "Customs clearance",
  [PackageStatusEnum.SHIPMENT_IN_CUSTOMS_WAREHOUSE]: "Customs hold",
  [PackageStatusEnum.SHIPMENT_DEPARTED]: "Departed origin",
  [PackageStatusEnum.SHIPMENT_IN_TRANSIT]: "In transit",
  [PackageStatusEnum.SHIPMENT_DEPARTED_TRANSIT]: "Transit hub",
  [PackageStatusEnum.SHIPMENT_ARRIVED_DESTINATION]: "Arrived",
  [PackageStatusEnum.SHIPMENT_UNDER_DESTINATION_CUSTOMS_CLEARANCE]: "Dest. customs",
  [PackageStatusEnum.SHIPMENT_IN_DESTINATION_WAREHOUSE]: "Dest. warehouse",
  [PackageStatusEnum.OUT_FOR_DELIVERY]: "Out for delivery",
  [PackageStatusEnum.SHIPMENT_DELIVERED]: "Delivered",
  [PackageStatusEnum.REJECTED_HYRE]: "Hyre rejected",
  [PackageStatusEnum.REJECTED_VENDOR]: "Vendor rejected",
  [PackageStatusEnum.CANCELLED]: "Cancelled",
};

const ACTIVE_SHIPMENT_WAITING_LABELS: Partial<Record<PackageStatusEnum, string>> = {
  [PackageStatusEnum.SHIPMENT_QUERY]: "Waiting for order confirmation",
  [PackageStatusEnum.SHIPMENT_ORDERED]: "Waiting for Hyre acceptance",
  [PackageStatusEnum.SHIPMENT_ACCEPTED_HYRE]: "Waiting for vendor acceptance",
  [PackageStatusEnum.SHIPMENT_ACCEPTED_VENDOR]: "Waiting for pickup arrangement",
  [PackageStatusEnum.SHIPMENT_PICKUP_ASSIGN]: "Waiting for package pickup",
  [PackageStatusEnum.SHIPMENT_DROPPED]: "Waiting for booking confirmation",
  [PackageStatusEnum.SHIPMENT_BOOKED]: "Waiting for warehouse processing",
  [PackageStatusEnum.IN_WAREHOUSE_FACILITY]: "Waiting for forwarder dispatch",
  [PackageStatusEnum.SHIPMENT_DISPATCHED_TO_FORWARDER]: "Waiting for customs processing",
  [PackageStatusEnum.SHIPMENT_UNDER_CUSTOM_CLEARANCE]: "Waiting for customs release",
  [PackageStatusEnum.SHIPMENT_IN_CUSTOMS_WAREHOUSE]: "Waiting for departure",
  [PackageStatusEnum.SHIPMENT_DEPARTED]: "Waiting for transit scan",
  [PackageStatusEnum.SHIPMENT_IN_TRANSIT]: "Waiting for next transit update",
  [PackageStatusEnum.SHIPMENT_DEPARTED_TRANSIT]: "Waiting for destination arrival",
  [PackageStatusEnum.SHIPMENT_ARRIVED_DESTINATION]: "Waiting for destination customs processing",
  [PackageStatusEnum.SHIPMENT_UNDER_DESTINATION_CUSTOMS_CLEARANCE]:
    "Waiting for destination release",
  [PackageStatusEnum.SHIPMENT_IN_DESTINATION_WAREHOUSE]: "Waiting for final dispatch",
  [PackageStatusEnum.OUT_FOR_DELIVERY]: "Waiting for delivery confirmation",
};

export function getActiveShipmentStatusLabel(status?: PackageStatusEnum) {
  if (!status) return "Shipment update";
  return ACTIVE_SHIPMENT_STATUS_LABELS[status] || capitalizeFirstLetter(status);
}

export function getActiveShipmentChipLabel(status?: PackageStatusEnum) {
  if (!status) return "Shipment";

  if (
    [
      PackageStatusEnum.SHIPMENT_QUERY,
      PackageStatusEnum.SHIPMENT_ORDERED,
      PackageStatusEnum.SHIPMENT_ACCEPTED_HYRE,
    ].includes(status)
  ) {
    return "Waiting review";
  }

  if (status === PackageStatusEnum.SHIPMENT_ACCEPTED_VENDOR) {
    return "Order accepted";
  }

  if (
    [PackageStatusEnum.SHIPMENT_PICKUP_ASSIGN, PackageStatusEnum.SHIPMENT_DROPPED].includes(status)
  ) {
    return "Pickup";
  }

  if (
    [
      PackageStatusEnum.SHIPMENT_BOOKED,
      PackageStatusEnum.IN_WAREHOUSE_FACILITY,
      PackageStatusEnum.SHIPMENT_DISPATCHED_TO_FORWARDER,
      PackageStatusEnum.SHIPMENT_DEPARTED,
      PackageStatusEnum.SHIPMENT_IN_TRANSIT,
      PackageStatusEnum.SHIPMENT_DEPARTED_TRANSIT,
    ].includes(status)
  ) {
    return "In transit";
  }

  if (
    [
      PackageStatusEnum.SHIPMENT_UNDER_CUSTOM_CLEARANCE,
      PackageStatusEnum.SHIPMENT_IN_CUSTOMS_WAREHOUSE,
      PackageStatusEnum.SHIPMENT_UNDER_DESTINATION_CUSTOMS_CLEARANCE,
    ].includes(status)
  ) {
    return "In customs";
  }

  if (
    [
      PackageStatusEnum.SHIPMENT_ARRIVED_DESTINATION,
      PackageStatusEnum.SHIPMENT_IN_DESTINATION_WAREHOUSE,
    ].includes(status)
  ) {
    return "Destination Country";
  }

  if (status === PackageStatusEnum.OUT_FOR_DELIVERY) {
    return "Out for delivery";
  }

  return getActiveShipmentStatusLabel(status);
}

export function isReviewingActiveShipment(status?: PackageStatusEnum) {
  if (!status) return false;

  return [
    PackageStatusEnum.SHIPMENT_QUERY,
    PackageStatusEnum.SHIPMENT_ORDERED,
    PackageStatusEnum.SHIPMENT_ACCEPTED_HYRE,
  ].includes(status);
}

export function isAcceptedActiveShipment(status?: PackageStatusEnum) {
  return status === PackageStatusEnum.SHIPMENT_ACCEPTED_VENDOR;
}

export function getActiveShipmentWaitingMessage(shipment: IHomeActiveShipment) {
  const remarks = shipment?.latestUpdate?.remarks?.trim();
  if (remarks) return remarks;
  const location = shipment?.latestUpdate?.location?.trim();
  if (location) return `Latest update from ${location}`;
  return (
    ACTIVE_SHIPMENT_WAITING_LABELS[shipment.status] ||
    `Waiting for ${getActiveShipmentStatusLabel(
      shipment.nextStatus || shipment.status
    ).toLowerCase()}`
  );
}

export function getActiveShipmentProgress(statusOrder?: number) {
  if (!statusOrder || statusOrder <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round((statusOrder / ACTIVE_STATUS_MAX_ORDER) * 100)));
}

export function getActiveShipmentRouteStartLabel() {
  return "Pickup";
}

export function isPendingActiveShipment(status: PackageStatusEnum) {
  return [
    PackageStatusEnum.SHIPMENT_QUERY,
    PackageStatusEnum.SHIPMENT_ORDERED,
    PackageStatusEnum.SHIPMENT_ACCEPTED_HYRE,
    PackageStatusEnum.SHIPMENT_ACCEPTED_VENDOR,
    PackageStatusEnum.SHIPMENT_PICKUP_ASSIGN,
  ].includes(status);
}

function getActiveShipmentPillStyle(status: PackageStatusEnum) {
  if (isReviewingActiveShipment(status)) {
    return {
      backgroundColor: "#F8FAFC",
      borderColor: "#CBD5E1",
      color: "#475569",
    };
  }

  if (isPendingActiveShipment(status)) {
    return {
      backgroundColor: "#FFFFFF",
      borderColor: "#DDDDDD",
      color: "#777777",
    };
  }

  if (
    [
      PackageStatusEnum.SHIPMENT_BOOKED,
      PackageStatusEnum.IN_WAREHOUSE_FACILITY,
      PackageStatusEnum.SHIPMENT_DISPATCHED_TO_FORWARDER,
      PackageStatusEnum.SHIPMENT_DEPARTED,
      PackageStatusEnum.SHIPMENT_IN_TRANSIT,
      PackageStatusEnum.SHIPMENT_DEPARTED_TRANSIT,
    ].includes(status)
  ) {
    return {
      backgroundColor: "#EFF6FF",
      borderColor: "#BFDBFE",
      color: "#2563EB",
    };
  }

  if (
    [
      PackageStatusEnum.SHIPMENT_UNDER_CUSTOM_CLEARANCE,
      PackageStatusEnum.SHIPMENT_IN_CUSTOMS_WAREHOUSE,
      PackageStatusEnum.SHIPMENT_UNDER_DESTINATION_CUSTOMS_CLEARANCE,
    ].includes(status)
  ) {
    return {
      backgroundColor: "#FFF7ED",
      borderColor: "#FED7AA",
      color: "#C2410C",
    };
  }

  if (
    [
      PackageStatusEnum.SHIPMENT_ARRIVED_DESTINATION,
      PackageStatusEnum.SHIPMENT_IN_DESTINATION_WAREHOUSE,
      PackageStatusEnum.OUT_FOR_DELIVERY,
    ].includes(status)
  ) {
    return {
      backgroundColor: "#ECFDF5",
      borderColor: "#A7F3D0",
      color: "#059669",
    };
  }

  return {
    backgroundColor: "#FFF7ED",
    borderColor: "#FED7AA",
    color: "#C2410C",
  };
}

export function getActiveShipmentTone(status: PackageStatusEnum) {
  const subtleGreyTone = {
    accentColor: "#AAAAAA",
    pillStyle: getActiveShipmentPillStyle(status),
    progressColor: "#9CA3AF",
    lineColor: "#D1D5DB",
    activeDotColor: "#AAAAAA",
    inactiveDotColor: "#DDDDDD",
  };

  const ongoingBlueTone = {
    accentColor: "#F97316",
    pillStyle: getActiveShipmentPillStyle(status),
    progressColor: "#2563EB",
    lineColor: "#FDBA74",
    activeDotColor: "#C2410C",
    inactiveDotColor: "#FDBA74",
  };

  return isPendingActiveShipment(status) ? subtleGreyTone : ongoingBlueTone;
}
