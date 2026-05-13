import { IRatePriorityServiceRegionGroup, IRatePriorityServiceRegionZone } from "interfaces";

export type ServiceRegionSelection =
  | {
      mode: "none";
      label: "";
      locationID?: undefined;
      userLatitude?: undefined;
      userLongitude?: undefined;
    }
  | {
      mode: "manual";
      label: string;
      locationID: string;
      regionId: string;
      regionName: string;
      subZoneName: string;
      userLatitude?: undefined;
      userLongitude?: undefined;
    }
  | {
      mode: "my-location";
      label: "My Location";
      locationID?: undefined;
      userLatitude: number;
      userLongitude: number;
    };

export type LocationPermissionModalState = {
  mode: "permission" | "error";
  title: string;
  description: string;
} | null;

export const EMPTY_SERVICE_REGION_SELECTION: ServiceRegionSelection = {
  mode: "none",
  label: "",
};

export const buildManualServiceRegionSelection = (
  group: IRatePriorityServiceRegionGroup,
  item: IRatePriorityServiceRegionZone
): ServiceRegionSelection => ({
  mode: "manual",
  label: item.name,
  locationID: item._id,
  regionId: group._id,
  regionName: group.name,
  subZoneName: item.name,
});

export const getLocationButtonLabel = (selection: ServiceRegionSelection) =>
  selection.label || "Location";
