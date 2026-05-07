/* eslint-disable react-hooks/exhaustive-deps */
import React, { useContext, useEffect, useMemo, useState } from "react";
import { Cascader, Dropdown, Empty, Modal, Select, Tabs, message } from "antd";
import type { CascaderProps, MenuProps } from "antd";
import { Reorder } from "framer-motion";
import { FiMenu, FiMoreVertical, FiTrash2 } from "react-icons/fi";
import { useSearchParams } from "react-router-dom";
import { MyButton, PageTemplate, ViewFile } from "components";
import { ApiUrl, PageLinks } from "constant";
import { OptionContext } from "context";
import {
  CountryType,
  DeliveryLocationTypeEnum,
  IDeliveryLocation,
  IRatePriority,
  QueryNames,
  IVendor,
} from "interfaces";
import { Api } from "services";
import { capitalizeFirstLetter, getCountryOptions } from "utils";

type LocationCascaderOption = {
  label: string;
  value: string;
  children?: LocationCascaderOption[];
};

type PriorityVendor = Pick<
  IVendor,
  "_id" | "name" | "legalName" | "logo" | "primaryEmail" | "phone"
>;

const VENDOR_PAGE_SIZE = 50;

const getVendorValue = (vendor: string | IVendor): PriorityVendor | null => {
  if (!vendor || typeof vendor === "string") return null;
  return vendor as PriorityVendor;
};

function RatePriorityPage() {
  const { getApi, putApi, deleteApi } = Api();
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    options: { deliveryLocations },
    handlers: { getDeliveryLocationOptions },
  } = useContext(OptionContext);
  const [messageApi, contextHolder] = message.useMessage();
  const sourceParam = searchParams.get(QueryNames.SOURCE) || "";
  const destinationParam = getValidCountryType(searchParams.get(QueryNames.DESTINATION));
  const [destinationCountries, setDestinationCountries] = useState<CountryType[]>([]);
  const [priorities, setPriorities] = useState<IRatePriority[]>([]);
  const [activeDestination, setActiveDestination] = useState<CountryType | "">(destinationParam);
  const [eligibleVendors, setEligibleVendors] = useState<PriorityVendor[]>([]);
  const [selectedVendors, setSelectedVendors] = useState<PriorityVendor[]>([]);
  const [vendorQuery, setVendorQuery] = useState("");
  const [vendorPage, setVendorPage] = useState(1);
  const [isVendorDropdownOpen, setVendorDropdownOpen] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const [isSaving, setSaving] = useState(false);
  const [deletingPriorityId, setDeletingPriorityId] = useState<string | null>(null);

  const serviceAreaId = sourceParam;
  const selectedPath = useMemo(
    () => (serviceAreaId ? buildSelectedPath(serviceAreaId, deliveryLocations || []) : []),
    [deliveryLocations, serviceAreaId]
  );
  const serviceArea = useMemo(
    () => deliveryLocations?.find((location) => location?._id === serviceAreaId),
    [deliveryLocations, serviceAreaId]
  );
  const sourceCountry = serviceArea?.resolvedHierarchy?.country?.country || serviceArea?.country;
  const countryOptions = useMemo(() => getCountryOptions(), []);
  const countryLabelMap = useMemo(
    () =>
      countryOptions.reduce<Record<string, string>>((result, option) => {
        result[String(option.value)] = String(option.label);
        return result;
      }, {}),
    [countryOptions]
  );
  const locationOptions = useMemo(
    () => buildLocationOptions(deliveryLocations || [], countryLabelMap),
    [deliveryLocations, countryLabelMap]
  );
  const selectedVendorIds = useMemo(
    () => new Set(selectedVendors.map((vendor) => vendor._id)),
    [selectedVendors]
  );
  const filteredVendorOptions = useMemo(
    () =>
      eligibleVendors
        .filter((vendor) => !selectedVendorIds.has(vendor._id))
        .filter((vendor) => {
          const searchValue = vendorQuery.trim().toLowerCase();
          if (!searchValue) return true;
          return [vendor.name, vendor.legalName, vendor.primaryEmail, vendor.phone]
            .filter(Boolean)
            .some((value) => String(value).toLowerCase().includes(searchValue));
        })
        .map((vendor) => ({
          value: vendor._id,
          label: vendor.name || vendor.legalName,
        })),
    [eligibleVendors, selectedVendorIds, vendorQuery]
  );
  const totalVendorPages = useMemo(
    () => Math.max(1, Math.ceil(filteredVendorOptions.length / VENDOR_PAGE_SIZE)),
    [filteredVendorOptions.length]
  );
  const paginatedVendorOptions = useMemo(
    () =>
      filteredVendorOptions.slice(
        (vendorPage - 1) * VENDOR_PAGE_SIZE,
        vendorPage * VENDOR_PAGE_SIZE
      ),
    [filteredVendorOptions, vendorPage]
  );

  useEffect(() => {
    void getDeliveryLocationOptions({
      toggleStatus: "on",
      includeIDs: sourceParam ? [sourceParam] : [],
    });
  }, [getDeliveryLocationOptions, sourceParam]);

  useEffect(() => {
    if (destinationParam !== activeDestination) {
      setActiveDestination(destinationParam);
    }
  }, [activeDestination, destinationParam]);

  useEffect(() => {
    if (!serviceAreaId) {
      setDestinationCountries([]);
      setPriorities([]);
      setActiveDestination("");
      setEligibleVendors([]);
      setSelectedVendors([]);
      setVendorQuery("");
      setVendorPage(1);
      setVendorDropdownOpen(false);
      return;
    }
    void hydrateServiceArea(serviceAreaId);
  }, [serviceAreaId]);

  useEffect(() => {
    if (!serviceAreaId || !activeDestination) {
      setSelectedVendors([]);
      return;
    }
    setVendorQuery("");
    setVendorPage(1);
    setVendorDropdownOpen(false);
    void hydratePriorityDetail(serviceAreaId, activeDestination);
  }, [serviceAreaId, activeDestination]);

  useEffect(() => {
    if (!serviceAreaId || !activeDestination) {
      setEligibleVendors([]);
      return;
    }
    void hydrateEligibleVendors(serviceAreaId, activeDestination);
  }, [serviceAreaId, activeDestination]);

  useEffect(() => {
    setVendorPage(1);
  }, [vendorQuery, activeDestination, serviceAreaId]);

  useEffect(() => {
    if (vendorPage > totalVendorPages) {
      setVendorPage(totalVendorPages);
    }
  }, [vendorPage, totalVendorPages]);

  const hydrateServiceArea = async (nextServiceAreaId: string) => {
    setLoading(true);
    try {
      const [destinationRes, prioritiesRes] = (await Promise.all([
        getApi(ApiUrl.ratePriority.get_destinations, { serviceArea: nextServiceAreaId }),
        getApi(ApiUrl.ratePriority.get_lists, { serviceArea: nextServiceAreaId }),
      ])) as [{ data?: CountryType[] }, { data?: IRatePriority[] }];
      const nextDestinations: CountryType[] = destinationRes?.data || [];
      const nextPriorities: IRatePriority[] = prioritiesRes?.data || [];
      setDestinationCountries(nextDestinations);
      setPriorities(nextPriorities);
      const nextDestination =
        (destinationParam && nextDestinations.includes(destinationParam) && destinationParam) ||
        (activeDestination && nextDestinations.includes(activeDestination) && activeDestination) ||
        nextPriorities?.[0]?.destinationCountry ||
        nextDestinations?.[0] ||
        "";
      setActiveDestination(nextDestination);
      updateQueryParams({
        source: nextServiceAreaId,
        destination: nextDestination,
      });
    } catch (err) {
      setDestinationCountries([]);
      setPriorities([]);
      setActiveDestination("");
      void messageApi.error("Unable to load rate priorities.");
    } finally {
      setLoading(false);
    }
  };

  const hydratePriorityDetail = async (
    nextServiceAreaId: string,
    destinationCountry: CountryType
  ) => {
    setLoading(true);
    try {
      const detailRes = (await getApi(ApiUrl.ratePriority.get_details, {
        serviceArea: nextServiceAreaId,
        destinationCountry,
      })) as { data?: IRatePriority | null };
      const detail = detailRes?.data || null;
      setSelectedVendors(
        (detail?.vendors || [])
          .map((item) => getVendorValue(item.vendor))
          .filter((vendor): vendor is PriorityVendor => Boolean(vendor))
      );
    } catch (err) {
      setEligibleVendors([]);
      setSelectedVendors([]);
      void messageApi.error("Unable to load vendors for this country.");
    } finally {
      setLoading(false);
    }
  };

  const hydrateEligibleVendors = async (
    nextServiceAreaId: string,
    destinationCountry: CountryType
  ) => {
    setLoading(true);
    try {
      const vendorRes = (await getApi(ApiUrl.ratePriority.get_eligibleVendors, {
        serviceArea: nextServiceAreaId,
        destinationCountry,
      })) as { data?: PriorityVendor[] };
      const vendors: PriorityVendor[] = vendorRes?.data || [];
      setEligibleVendors(vendors);
    } catch (err) {
      setEligibleVendors([]);
      void messageApi.error("Unable to load eligible vendors.");
    } finally {
      setLoading(false);
    }
  };

  const savePriority = async () => {
    if (!serviceAreaId || !activeDestination) return;
    setSaving(true);
    try {
      const res = await putApi(ApiUrl.ratePriority.put_save, {
        serviceArea: serviceAreaId,
        destinationCountry: activeDestination,
        vendors: selectedVendors.map((vendor, index) => ({
          vendor: vendor._id,
          priority: index + 1,
        })),
      });
      const savedPriority = res?.data as IRatePriority;
      setPriorities((current) => {
        const exists = current.some((item) => item.destinationCountry === activeDestination);
        if (exists) {
          return current.map((item) =>
            item.destinationCountry === activeDestination ? savedPriority : item
          );
        }
        return [...current, savedPriority].sort((a, b) =>
          a.destinationCountry.localeCompare(b.destinationCountry)
        );
      });
      void messageApi.success("Rate priority saved.");
    } catch (err) {
      void messageApi.error("Unable to save rate priority.");
    } finally {
      setSaving(false);
    }
  };

  const addDestination = (destinationCountry: CountryType) => {
    setActiveDestination(destinationCountry);
    updateQueryParams({ source: serviceAreaId, destination: destinationCountry });
    setVendorQuery("");
    setVendorPage(1);
    setVendorDropdownOpen(false);
    setPriorities((current) => {
      if (current.some((item) => item.destinationCountry === destinationCountry)) return current;
      return [
        ...current,
        {
          _id: destinationCountry,
          serviceArea: serviceAreaId,
          sourceCountry: sourceCountry || CountryType.NEPAL,
          destinationCountry,
          vendors: [],
        },
      ];
    });
  };

  const updateQueryParams = ({
    source,
    destination,
  }: {
    source?: string;
    destination?: CountryType | "";
  }) => {
    const nextSearchParams = new URLSearchParams(searchParams);

    if (source) nextSearchParams.set(QueryNames.SOURCE, source);
    else nextSearchParams.delete(QueryNames.SOURCE);

    if (destination) nextSearchParams.set(QueryNames.DESTINATION, destination);
    else nextSearchParams.delete(QueryNames.DESTINATION);

    setSearchParams(nextSearchParams, { replace: true });
  };

  const handleServiceAreaChange = (value: string[]) => {
    const nextPath = Array.isArray(value) ? value.map((item) => String(item)) : [];
    const nextServiceAreaId = nextPath[nextPath.length - 1] || "";
    setDestinationCountries([]);
    setPriorities([]);
    setEligibleVendors([]);
    setSelectedVendors([]);
    setVendorQuery("");
    setVendorPage(1);
    setVendorDropdownOpen(false);
    setActiveDestination("");
    updateQueryParams({ source: nextServiceAreaId, destination: "" });
  };

  const addVendor = (vendorId: string) => {
    const vendor = eligibleVendors.find((item) => item._id === vendorId);
    if (!vendor || selectedVendorIds.has(vendorId)) return;
    setSelectedVendors((current) => [...current, vendor]);
    setVendorQuery("");
    setVendorDropdownOpen(true);
  };

  const removeVendor = (vendorId: string) => {
    setSelectedVendors((current) => current.filter((vendor) => vendor._id !== vendorId));
  };

  const removePriority = async (priority: IRatePriority) => {
    if (!priority?._id || deletingPriorityId === priority._id) return;

    setDeletingPriorityId(priority._id);
    try {
      await deleteApi(ApiUrl.ratePriority.delete_remove(priority._id));
      setPriorities((current) => {
        const remainingPriorities = current.filter((item) => item._id !== priority._id);

        if (activeDestination === priority.destinationCountry) {
          const nextDestination = remainingPriorities[0]?.destinationCountry || "";
          setActiveDestination(nextDestination);
          setSelectedVendors([]);
          setVendorQuery("");
          setVendorPage(1);
          setVendorDropdownOpen(false);
          updateQueryParams({
            source: serviceAreaId,
            destination: nextDestination,
          });
        }

        return remainingPriorities;
      });
      void messageApi.success("Rate priority deleted.");
    } catch (err) {
      void messageApi.error("Unable to delete rate priority.");
    } finally {
      setDeletingPriorityId(null);
    }
  };

  const moveVendor = (vendorId: string, direction: "top" | "up" | "down" | "bottom") => {
    setSelectedVendors((current) => {
      const currentIndex = current.findIndex((vendor) => vendor._id === vendorId);
      if (currentIndex < 0) return current;

      const targetIndexMap = {
        top: 0,
        up: Math.max(0, currentIndex - 1),
        down: Math.min(current.length - 1, currentIndex + 1),
        bottom: current.length - 1,
      };
      const targetIndex = targetIndexMap[direction];

      if (targetIndex === currentIndex) return current;

      const next = [...current];
      const [vendor] = next.splice(currentIndex, 1);
      next.splice(targetIndex, 0, vendor);
      return next;
    });
  };

  const tabItems = priorities.map((priority) => ({
    key: priority.destinationCountry,
    label: (
      <div className="flex items-center gap-2">
        <span>
          {capitalizeFirstLetter(priority.sourceCountry)} to{" "}
          {capitalizeFirstLetter(priority.destinationCountry)}
        </span>
        <button
          type="button"
          className="flex h-5 w-5 items-center justify-center rounded-sm text-gray-400 transition hover:bg-red-50 hover:text-red-600"
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            Modal.confirm({
              title: "Delete rate priority",
              content: `Delete priority for ${capitalizeFirstLetter(
                priority.sourceCountry
              )} to ${capitalizeFirstLetter(priority.destinationCountry)}?`,
              okText: "Delete",
              okButtonProps: { danger: true, loading: deletingPriorityId === priority._id },
              onOk: async () => {
                await removePriority(priority);
              },
            });
          }}
          aria-label={`Delete ${capitalizeFirstLetter(priority.destinationCountry)} priority`}
        >
          <FiTrash2 className="text-sm" />
        </button>
      </div>
    ),
  }));

  return (
    <PageTemplate backLink={PageLinks.dashboard.more} title="Rate Priority">
      {contextHolder}
      <div className="flex h-full flex-col gap-6 overflow-y-auto hide-scrollbar">
        <div className="grid grid-cols-1 gap-4 rounded-xl border border-gray-100 bg-white p-5 md:grid-cols-[minmax(280px,420px)_minmax(220px,320px)]">
          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium">
              Service Region <span className="text-red-500">*</span>
            </span>
            <Cascader
              options={locationOptions}
              value={selectedPath}
              onChange={(value) => handleServiceAreaChange(value as string[])}
              placeholder="Select country / region / sub-zone"
              changeOnSelect={false}
              showSearch
              className="w-full"
            />
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium">
              Destination Country <span className="text-red-500">*</span>
            </span>
            <Select
              disabled={!serviceAreaId || !destinationCountries.length}
              value={activeDestination || undefined}
              onChange={addDestination}
              placeholder="Select destination country"
              options={destinationCountries.map((country) => ({
                value: country,
                label: countryLabelMap[country] || capitalizeFirstLetter(country),
              }))}
              showSearch
              optionFilterProp="label"
            />
          </div>
        </div>

        {serviceAreaId ? (
          <div className="flex min-h-0 flex-1 flex-col gap-5 rounded-xl border border-gray-100 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-lg font-semibold">
                  {serviceArea?.name || "Selected service region"}
                </div>
                <div className="text-sm text-gray-500">
                  Source country: {capitalizeFirstLetter(sourceCountry || "-")}
                </div>
              </div>
              <MyButton
                name="Save Priority"
                disabled={!activeDestination || isLoading}
                loading={isSaving}
                onClick={() => void savePriority()}
                size={"middle"}
              />
            </div>

            {tabItems.length > 0 && (
              <Tabs
                activeKey={activeDestination}
                onChange={(key) => addDestination(key as CountryType)}
                items={tabItems}
              />
            )}

            {activeDestination ? (
              <div className="grid min-h-0 grid-cols-1 gap-5 lg:grid-cols-[360px_minmax(0,1fr)]">
                <div className="flex flex-col gap-3">
                  <span className="text-sm font-medium">Add Vendors</span>
                  <Select
                    key={`${serviceAreaId || "no-service-area"}-${
                      activeDestination || "no-destination"
                    }`}
                    open={isVendorDropdownOpen}
                    value={undefined}
                    onChange={addVendor}
                    onSearch={setVendorQuery}
                    onFocus={() => setVendorDropdownOpen(true)}
                    onClick={() => setVendorDropdownOpen(true)}
                    onDropdownVisibleChange={setVendorDropdownOpen}
                    placeholder="Search and add vendor"
                    options={paginatedVendorOptions}
                    showSearch
                    searchValue={vendorQuery}
                    filterOption={false}
                    autoClearSearchValue={false}
                    notFoundContent={isLoading ? "Loading vendors..." : "No vendors found"}
                    dropdownRender={(menu) => (
                      <div>
                        {menu}
                        {filteredVendorOptions.length > VENDOR_PAGE_SIZE && (
                          <div className="flex items-center justify-between border-t border-gray-100 px-3 py-2">
                            <button
                              type="button"
                              className="rounded-md px-2 py-1 text-xs text-gray-600 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                              disabled={vendorPage === 1}
                              onMouseDown={(event) => event.preventDefault()}
                              onClick={() => setVendorPage((current) => Math.max(1, current - 1))}
                            >
                              Previous
                            </button>
                            <span className="text-xs text-gray-500">
                              Page {vendorPage} of {totalVendorPages}
                            </span>
                            <button
                              type="button"
                              className="rounded-md px-2 py-1 text-xs text-gray-600 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                              disabled={vendorPage === totalVendorPages}
                              onMouseDown={(event) => event.preventDefault()}
                              onClick={() =>
                                setVendorPage((current) => Math.min(totalVendorPages, current + 1))
                              }
                            >
                              Next
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                    disabled={isLoading}
                  />
                  <div className="rounded-lg bg-gray-50 p-3 text-sm text-gray-500">
                    Selected vendors are used only when customer-facing courier rates have the same
                    calculated price.
                  </div>
                </div>

                <PriorityList
                  vendors={selectedVendors}
                  onReorder={setSelectedVendors}
                  onMove={moveVendor}
                  onRemove={removeVendor}
                />
              </div>
            ) : (
              <Empty description="Select a destination country to manage priority." />
            )}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-gray-200 bg-white p-10">
            <Empty description="Select a service region to begin." />
          </div>
        )}
      </div>
    </PageTemplate>
  );
}

function PriorityList({
  vendors,
  onReorder,
  onMove,
  onRemove,
}: {
  vendors: PriorityVendor[];
  onReorder(vendors: PriorityVendor[]): void;
  onMove(vendorId: string, direction: "top" | "up" | "down" | "bottom"): void;
  onRemove(vendorId: string): void;
}) {
  if (!vendors.length) {
    return (
      <div className="rounded-xl border border-dashed border-gray-200 p-8">
        <Empty description="No vendors selected for this route." />
      </div>
    );
  }

  return (
    <div className="min-h-0 overflow-y-auto pr-1">
      <Reorder.Group
        axis="y"
        values={vendors}
        onReorder={onReorder}
        className="flex flex-col gap-3"
      >
        {vendors.map((vendor, index) => {
          const isFirst = index === 0;
          const isLast = index === vendors.length - 1;
          const menuItems: MenuProps["items"] = [
            {
              key: "top",
              label: "Move to Top",
              disabled: isFirst,
              onClick: () => onMove(vendor._id, "top"),
            },
            {
              key: "up",
              label: "Move Up",
              disabled: isFirst,
              onClick: () => onMove(vendor._id, "up"),
            },
            {
              key: "down",
              label: "Move Down",
              disabled: isLast,
              onClick: () => onMove(vendor._id, "down"),
            },
            {
              key: "bottom",
              label: "Move to Bottom",
              disabled: isLast,
              onClick: () => onMove(vendor._id, "bottom"),
            },
          ];

          return (
            <Reorder.Item
              key={vendor._id}
              value={vendor}
              className="rounded-lg border border-gray-100 bg-white shadow-sm"
              whileDrag={{ scale: 1.01, boxShadow: "0 18px 42px rgba(15,23,42,0.14)" }}
            >
              <div className="grid grid-cols-[32px_40px_44px_minmax(0,1fr)_84px] items-center gap-3 p-3">
                <FiMenu className="text-lg text-gray-400" />
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-sm font-semibold text-white">
                  {index + 1}
                </div>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-gray-100 bg-gray-50">
                  {vendor.logo ? (
                    <ViewFile
                      className="max-h-8 max-w-8 object-contain"
                      name={[vendor.logo]}
                      canPreview={false}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-sm font-semibold text-gray-500">
                      {(vendor.name || vendor.legalName || "?")[0]?.toUpperCase()}
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <div className="truncate font-medium">{vendor.name || vendor.legalName}</div>
                  <div className="truncate text-xs text-gray-500">{vendor.legalName || "-"}</div>
                  <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-500">
                    <span className="truncate">{vendor.primaryEmail || "-"}</span>
                    <span className="truncate">{vendor.phone || "-"}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-red-50 hover:text-red-600"
                    onClick={() => onRemove(vendor._id)}
                    aria-label="Remove vendor"
                  >
                    <FiTrash2 />
                  </button>
                  <Dropdown trigger={["click"]} menu={{ items: menuItems }}>
                    <button
                      type="button"
                      className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-gray-100 hover:text-gray-700"
                      aria-label="Reorder vendor options"
                      onClick={(event) => event.stopPropagation()}
                    >
                      <FiMoreVertical />
                    </button>
                  </Dropdown>
                </div>
              </div>
            </Reorder.Item>
          );
        })}
      </Reorder.Group>
    </div>
  );
}

const buildLocationOptions = (
  locations: IDeliveryLocation[],
  countryLabelMap: Record<string, string>
): CascaderProps["options"] => {
  const countries = locations.filter(
    (location) => location.nodeType === DeliveryLocationTypeEnum.COUNTRY
  );
  const regions = locations.filter(
    (location) => location.nodeType === DeliveryLocationTypeEnum.REGION
  );
  const subZones = locations.filter(
    (location) => location.nodeType === DeliveryLocationTypeEnum.SUB_ZONE
  );

  return countries
    .map<LocationCascaderOption | null>((country) => {
      const regionOptions = regions
        .filter((region) => region.parent === country._id)
        .map<LocationCascaderOption | null>((region) => {
          const subZoneOptions = subZones
            .filter((subZone) => subZone.parent === region._id)
            .map((subZone) => ({
              label: subZone.name,
              value: subZone._id,
            }));
          if (!subZoneOptions.length) return null;
          return {
            label: region.name,
            value: region._id,
            children: subZoneOptions,
          };
        })
        .filter((item): item is LocationCascaderOption => Boolean(item));
      if (!regionOptions.length) return null;
      return {
        label:
          countryLabelMap[country.country || ""] ||
          capitalizeFirstLetter(country.country || country.name),
        value: country._id,
        children: regionOptions,
      };
    })
    .filter(Boolean) as CascaderProps["options"];
};

const getValidCountryType = (value: string | null): CountryType | "" => {
  if (!value) return "";
  return Object.values(CountryType).includes(value as CountryType) ? (value as CountryType) : "";
};

const buildSelectedPath = (serviceAreaId: string, locations: IDeliveryLocation[]): string[] => {
  const deliveryLocationMap = new Map(locations.map((location) => [location._id, location]));
  const serviceArea = deliveryLocationMap.get(serviceAreaId);
  if (!serviceArea) return [];

  const hierarchyPath = [
    serviceArea.resolvedHierarchy?.country?._id,
    serviceArea.resolvedHierarchy?.region?._id,
    serviceArea._id,
  ].filter((value): value is string => Boolean(value));
  const dedupedHierarchyPath = hierarchyPath.filter(
    (value, index) => hierarchyPath.indexOf(value) === index
  );
  if (dedupedHierarchyPath.length) {
    return dedupedHierarchyPath;
  }

  const fallbackPath: string[] = [];
  let currentLocation: IDeliveryLocation | undefined = serviceArea;

  while (currentLocation) {
    fallbackPath.unshift(currentLocation._id);
    const parentId =
      typeof currentLocation.parent === "string"
        ? currentLocation.parent
        : currentLocation.parent?._id;
    currentLocation = parentId ? deliveryLocationMap.get(parentId) : undefined;
  }

  return fallbackPath;
};

export default RatePriorityPage;
