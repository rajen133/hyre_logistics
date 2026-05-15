import React, { memo } from "react";
import { Drawer } from "antd";
import { MyButton, MyModal } from "components";
import {
  AppIconType,
  IRatePriorityServiceRegionGroup,
  IRatePriorityServiceRegionZone,
} from "interfaces";
import {
  EMPTY_SERVICE_REGION_SELECTION,
  getLocationButtonLabel,
  LocationPermissionModalState,
  ServiceRegionSelection,
} from "../locationSort.helpers";
import {
  FiCheck,
  FiChevronDown,
  FiChevronRight,
  FiMapPin,
  FiNavigation,
  FiTarget,
  FiZap,
} from "react-icons/fi";

type LocationSortControlProps = {
  sortingBy: string;
  isSmScreen: boolean;
  serviceRegionGroups: IRatePriorityServiceRegionGroup[];
  selectedServiceRegion: ServiceRegionSelection;
  isServiceRegionLoading: boolean;
  expandedRegionId: string | null;
  isServiceRegionPickerOpen: boolean;
  isPermissionPromptOpen: boolean;
  locationModalState: LocationPermissionModalState;
  isResolvingMyLocation: boolean;
  onToggleLocationPanel: () => void;
  onCloseLocationPanel: () => void;
  onSelectSortOption: (value: string) => void;
  onOpenMyLocationPermission: () => void;
  onRequestMyLocation: () => void;
  onClosePermissionPrompt: () => void;
  onToggleRegion: (regionId: string) => void;
  onSelectManualRegion: (
    group: IRatePriorityServiceRegionGroup,
    item: IRatePriorityServiceRegionZone
  ) => void;
};

const LocationSortControl = ({
  sortingBy,
  isSmScreen,
  serviceRegionGroups,
  selectedServiceRegion,
  isServiceRegionLoading,
  expandedRegionId,
  isServiceRegionPickerOpen,
  isPermissionPromptOpen,
  locationModalState,
  isResolvingMyLocation,
  onToggleLocationPanel,
  onCloseLocationPanel,
  onSelectSortOption,
  onOpenMyLocationPermission,
  onRequestMyLocation,
  onClosePermissionPrompt,
  onToggleRegion,
  onSelectManualRegion,
}: LocationSortControlProps) => {
  const isLocationSortActive = sortingBy === "LOCATION";
  const isLocationButtonActive =
    isLocationSortActive ||
    isServiceRegionPickerOpen ||
    isPermissionPromptOpen ||
    !!locationModalState;
  const locationButtonLabel = getLocationButtonLabel(
    selectedServiceRegion || EMPTY_SERVICE_REGION_SELECTION
  );

  const showMyLocation = false;

  const pickerPanel = (
    <div
      className={`overflow-hidden bg-white ${
        isSmScreen
          ? "w-full"
          : "absolute right-0 top-[calc(100%+8px)] z-30 w-[80%] rounded-[20px] border border-slate-200 shadow-[0_14px_32px_rgba(15,23,42,0.10)]"
      }`}
    >
      {showMyLocation && (
        <div
          className={`border-b border-slate-100 px-4 py-4 ${
            isSmScreen ? "px-0 pt-4" : "px-3.5 py-3.5"
          }`}
        >
          <button
            type="button"
            onClick={onOpenMyLocationPermission}
            className={`mt-1 flex w-full items-center justify-between gap-2.5 rounded-lg px-2.5 py-2 text-left transition-all duration-200 ${
              selectedServiceRegion.mode === "my-location"
                ? isSmScreen
                  ? "bg-white text-blue-700"
                  : "bg-blue-50/70 text-blue-700"
                : isSmScreen
                  ? "bg-white text-slate-900 hover:bg-slate-50"
                  : "bg-slate-50 text-slate-900 hover:bg-slate-100"
            }`}
          >
            <div className="flex items-center gap-2">
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-lg text-sm text-blue-600 ${
                  isSmScreen ? "bg-slate-50" : "bg-white shadow-sm"
                }`}
              >
                <FiNavigation />
              </span>
              <div>
                <div className="text-xs font-semibold">My Location</div>
                <div className="text-[11px] text-slate-500">Use current device location</div>
              </div>
            </div>
            {selectedServiceRegion.mode === "my-location" ? (
              <FiCheck className="text-sm text-blue-600" />
            ) : (
              <FiChevronRight className="text-xs text-slate-400" />
            )}
          </button>
        </div>
      )}

      <div className={`max-h-[360px] overflow-y-auto bg-white ${isSmScreen ? "py-2" : "py-1.5"}`}>
        {isServiceRegionLoading ? (
          <div className={`space-y-2 ${isSmScreen ? "px-4 py-4" : "px-3.5 py-3.5"}`}>
            {new Array(4).fill("").map((_, index) => (
              <div key={index} className="h-11 animate-pulse rounded-xl bg-slate-100" />
            ))}
          </div>
        ) : serviceRegionGroups.length ? (
          serviceRegionGroups.map((group) => {
            const isExpanded = expandedRegionId === group._id;
            const zoneCountLabel = `${group.zones.length} zone${
              group.zones.length === 1 ? "" : "s"
            }`;

            return (
              <div key={group._id} className="border-t border-slate-100 first:border-t-0">
                <button
                  type="button"
                  onClick={() => onToggleRegion(group._id)}
                  className={`flex w-full items-center justify-between gap-3 px-3.5 py-3 text-left transition-colors duration-200 ${
                    isExpanded ? "bg-slate-50" : "bg-white hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {isExpanded ? (
                      <FiChevronDown className="text-sm text-blue-600" />
                    ) : (
                      <FiChevronRight className="text-sm text-slate-400" />
                    )}
                    <span className="text-sm font-semibold text-slate-900">{group.name}</span>
                  </div>
                  <span className="text-xs font-semibold text-slate-400">{zoneCountLabel}</span>
                </button>

                {isExpanded ? (
                  <div className="bg-slate-50 px-3.5 pb-3">
                    <div className="space-y-1 pt-1">
                      {group.zones.map((item) => {
                        const isSelected =
                          selectedServiceRegion.mode === "manual" &&
                          selectedServiceRegion.locationID === item._id;

                        return (
                          <button
                            type="button"
                            key={item._id}
                            onClick={() => onSelectManualRegion(group, item)}
                            className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-1 text-left transition-all duration-200 ${
                              isSelected
                                ? "bg-blue-100 text-blue-700"
                                : "text-slate-700 hover:bg-white"
                            }`}
                          >
                            <div className="flex min-w-0 items-start gap-2.5">
                              <span
                                className={`mt-1 block w-[2px] rounded-full ${
                                  isSelected ? "bg-blue-300" : "bg-slate-200"
                                }`}
                              />
                              <span className="min-w-0">
                                <span className="block truncate text-sm font-medium">
                                  {item.name}
                                </span>
                              </span>
                            </div>
                            {isSelected ? (
                              <span className="flex h-3 w-3 items-center justify-center rounded-full bg-blue-600 text-[9px] text-white">
                                <FiCheck />
                              </span>
                            ) : null}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })
        ) : (
          <div className="px-5 py-8 text-sm text-slate-500">No service regions available.</div>
        )}
      </div>
    </div>
  );

  const permissionContent = (
    <div className="flex flex-col gap-5 p-1">
      <div
        className={`mx-auto flex h-16 w-16 items-center justify-center rounded-[22px] text-2xl shadow-[0_18px_30px_rgba(59,130,246,0.18)] ${
          locationModalState?.mode === "error"
            ? "bg-rose-100 text-rose-600 shadow-[0_18px_30px_rgba(244,63,94,0.18)]"
            : "bg-blue-100 text-blue-600"
        }`}
      >
        <FiMapPin />
      </div>
      <div className="space-y-2 text-center">
        <h3 className="text-xl font-semibold text-textPrimary">
          {locationModalState?.title || "Use your current location?"}
        </h3>
        <p className="text-sm leading-6 text-textSecondary">
          {locationModalState?.description ||
            "Allow location access to use My Location in shipment results. Your device will show the browser permission prompt after this step."}
        </p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <MyButton
          name={
            locationModalState?.mode === "error"
              ? "Try again"
              : isResolvingMyLocation
                ? "Checking location..."
                : "Allow location access"
          }
          onClick={
            locationModalState?.mode === "error" ? onOpenMyLocationPermission : onRequestMyLocation
          }
          disabled={isResolvingMyLocation}
          iconType={AppIconType.LOCATION}
          className="sm:flex-1"
        />
        <MyButton
          name={locationModalState?.mode === "error" ? "Close" : "Not now"}
          onClick={onClosePermissionPrompt}
          disabled={isResolvingMyLocation}
          variant="outlined"
          className="sm:flex-1"
        />
      </div>
    </div>
  );

  return (
    <>
      <div className="relative w-full shrink-0 sm:ml-auto sm:max-w-[380px]">
        <div className="flex flex-wrap items-stretch gap-1 rounded-[18px] border border-slate-200 bg-white p-1 shadow-[0_8px_20px_rgba(15,23,42,0.06)]">
          <button
            type="button"
            onClick={() => onSelectSortOption("PRICE")}
            className={`flex min-w-[90px] flex-1 items-center justify-center gap-1.5 rounded-[14px] px-2.5 py-2 text-[13px] font-semibold transition-all duration-200 ${
              sortingBy === "PRICE"
                ? "bg-blue-500 text-white shadow-[0_6px_14px_rgba(59,130,246,0.24)]"
                : "text-slate-900 hover:bg-slate-50"
            }`}
          >
            <FiTarget
              className={`text-[15px] ${sortingBy === "PRICE" ? "text-white" : "text-slate-400"}`}
            />
            <span>Cheapest</span>
            {sortingBy === "PRICE" ? <FiCheck className="text-sm" /> : null}
          </button>

          <button
            type="button"
            onClick={() => onSelectSortOption("FASTEST")}
            className={`flex min-w-[88px] flex-1 items-center justify-center gap-1.5 rounded-[14px] px-2.5 py-1.5 text-[13px] font-semibold transition-all duration-200 ${
              sortingBy === "FASTEST"
                ? "bg-blue-500 text-white shadow-[0_6px_14px_rgba(59,130,246,0.24)]"
                : "text-slate-900 hover:bg-slate-50"
            }`}
          >
            <FiZap
              className={`text-[15px] ${sortingBy === "FASTEST" ? "text-white" : "text-slate-400"}`}
            />
            <span>Fastest</span>
            {sortingBy === "FASTEST" ? <FiCheck className="text-sm" /> : null}
          </button>

          <button
            type="button"
            onClick={onToggleLocationPanel}
            className={`flex min-w-[140px] flex-[1.05] items-center justify-center gap-1.5 rounded-[14px] px-2.5 py-1.5 text-[13px] font-semibold transition-all duration-200 ${
              isLocationButtonActive
                ? "bg-blue-500 text-white shadow-[0_6px_14px_rgba(59,130,246,0.24)]"
                : "text-slate-900 hover:bg-slate-50"
            }`}
          >
            <FiMapPin
              className={`shrink-0 text-[15px] ${
                isLocationButtonActive ? "text-white" : "text-slate-400"
              }`}
            />
            <span className="truncate">{locationButtonLabel}</span>
            <FiChevronDown
              className={`shrink-0 text-xs transition-transform duration-200 ${
                isServiceRegionPickerOpen ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        {isServiceRegionPickerOpen && !isSmScreen ? (
          <>
            <button
              type="button"
              aria-label="Close service region dropdown"
              className="fixed inset-0 z-20 cursor-default bg-transparent"
              onClick={onCloseLocationPanel}
            />
            {pickerPanel}
          </>
        ) : null}
      </div>

      {!isSmScreen && (isPermissionPromptOpen || !!locationModalState) ? (
        <MyModal title={null} onCancel={onClosePermissionPrompt} width={480}>
          {permissionContent}
        </MyModal>
      ) : null}

      {isSmScreen ? (
        <>
          <Drawer
            open={isServiceRegionPickerOpen}
            onClose={onCloseLocationPanel}
            placement="bottom"
            height={560}
            title={null}
            styles={{ body: { padding: 0 } }}
          >
            <div className="relative">{pickerPanel}</div>
          </Drawer>
          <Drawer
            open={isPermissionPromptOpen || !!locationModalState}
            onClose={onClosePermissionPrompt}
            placement="bottom"
            height={410}
            title={null}
            styles={{ body: { padding: 20, paddingBottom: 28 } }}
          >
            {permissionContent}
          </Drawer>
        </>
      ) : null}
    </>
  );
};

export default memo(LocationSortControl);
