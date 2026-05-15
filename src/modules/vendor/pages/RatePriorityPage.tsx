/* eslint-disable react-hooks/exhaustive-deps */
import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { Cascader, Dropdown, Empty, Modal, Select, Tooltip, message } from "antd";
import type { CascaderProps, MenuProps } from "antd";
import { Reorder } from "framer-motion";
import { FiAlertTriangle, FiMapPin, FiMenu, FiMoreVertical, FiTrash2 } from "react-icons/fi";
import { useSearchParams } from "react-router-dom";
import { MyButton, MyTable, PageTemplate, ViewFile } from "components";
import { ApiUrl, PAGE_SIZE_OPTIONS, PageLinks } from "constant";
import { OptionContext } from "context";
import { usePaginationQuery } from "hooks";
import {
  CountryType,
  DeliveryLocationTypeEnum,
  IDeliveryLocation,
  IRatePriority,
  IRatePriorityServiceRegionGroup,
  IRatePrioritySummary,
  IRatePrioritySummaryPaginated,
  ITableColumns,
  QueryNames,
  IVendor,
  AppIconType,
} from "interfaces";
import { Api } from "services";
import { capitalizeFirstLetter, getCountryOptions } from "utils";

type LocationCascaderOption = {
  label: React.ReactNode;
  value: string;
  children?: LocationCascaderOption[];
};

const MY_LOCATION_CASCADER_VALUE = "__my_location__";

type PriorityVendor = Pick<
  IVendor,
  "_id" | "name" | "legalName" | "logo" | "primaryEmail" | "phone" | "serviceArea"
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
  const { page, pageSize, handlePaginationChange } = usePaginationQuery({
    pageSizeOptions: PAGE_SIZE_OPTIONS,
  });
  const [messageApi, contextHolder] = message.useMessage();
  const sourceParam = searchParams.get(QueryNames.SOURCE) || "";
  const destinationParam = getValidCountryType(searchParams.get(QueryNames.DESTINATION));
  const [destinationCountries, setDestinationCountries] = useState<CountryType[]>([]);
  const [availableServiceRegionIds, setAvailableServiceRegionIds] = useState<string[]>([]);
  const [prioritySummaries, setPrioritySummaries] = useState<IRatePrioritySummary[]>([]);
  const [summaryTotalDocs, setSummaryTotalDocs] = useState(0);
  const [activeDestination, setActiveDestination] = useState<CountryType | "">(destinationParam);
  const [, setActivePriority] = useState<IRatePriority | null>(null);
  const [eligibleVendors, setEligibleVendors] = useState<PriorityVendor[]>([]);
  const [selectedVendors, setSelectedVendors] = useState<PriorityVendor[]>([]);
  const [vendorQuery, setVendorQuery] = useState("");
  const [vendorPage, setVendorPage] = useState(1);
  const [isVendorDropdownOpen, setVendorDropdownOpen] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const [isSaving, setSaving] = useState(false);
  const [deletingPriorityId, setDeletingPriorityId] = useState<string | null>(null);
  const editorSectionRef = useRef<HTMLDivElement | null>(null);

  const serviceAreaId = sourceParam;
  const selectedPath = useMemo(
    () => (serviceAreaId ? buildSelectedPath(serviceAreaId, deliveryLocations || []) : []),
    [deliveryLocations, serviceAreaId]
  );
  const serviceArea = useMemo(
    () => deliveryLocations?.find((location) => location?._id === serviceAreaId),
    [deliveryLocations, serviceAreaId]
  );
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
    () => buildLocationOptions(deliveryLocations || []),
    [deliveryLocations]
  );
  const filteredLocationOptions = useMemo(
    () =>
      addMyLocationOption(
        filterLocationOptionsByLeafIds(locationOptions, new Set(availableServiceRegionIds))
      ),
    [availableServiceRegionIds, locationOptions]
  );
  const selectedVendorIds = useMemo(
    () => new Set(selectedVendors.map((vendor) => vendor._id)),
    [selectedVendors]
  );
  const eligibleVendorIds = useMemo(
    () => new Set(eligibleVendors.map((vendor) => vendor._id)),
    [eligibleVendors]
  );
  const invalidSelectedVendors = useMemo(() => {
    if (!serviceAreaId) return [];
    return selectedVendors.filter((vendor) => !eligibleVendorIds.has(vendor._id));
  }, [eligibleVendorIds, selectedVendors, serviceAreaId]);
  const invalidSelectedVendorIds = useMemo(
    () => new Set(invalidSelectedVendors.map((vendor) => vendor._id)),
    [invalidSelectedVendors]
  );
  const hasInvalidSelectedVendors = invalidSelectedVendors.length > 0;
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
    void hydrateDestinations();
  }, []);

  useEffect(() => {
    void hydratePrioritySummaries(page, pageSize);
  }, [page, pageSize]);

  useEffect(() => {
    if (destinationParam !== activeDestination) setActiveDestination(destinationParam);
  }, [activeDestination, destinationParam]);

  useEffect(() => {
    if (!activeDestination) {
      setAvailableServiceRegionIds([]);
      setActivePriority(null);
      setEligibleVendors([]);
      setSelectedVendors([]);
      setVendorQuery("");
      setVendorPage(1);
      setVendorDropdownOpen(false);
      return;
    }
    void hydrateServiceRegions(activeDestination);
  }, [activeDestination]);

  useEffect(() => {
    if (!activeDestination) {
      setActivePriority(null);
      setEligibleVendors([]);
      setSelectedVendors([]);
      return;
    }
    setVendorQuery("");
    setVendorPage(1);
    setVendorDropdownOpen(false);
    void hydratePriorityDetail(serviceAreaId, activeDestination);
  }, [serviceAreaId, activeDestination]);

  useEffect(() => {
    if (!activeDestination) {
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

  const hydrateDestinations = async () => {
    setLoading(true);
    try {
      const destinationRes = (await getApi(ApiUrl.ratePriority.get_destinations)) as {
        data?: CountryType[];
      };
      const nextDestinations: CountryType[] = destinationRes?.data || [];
      setDestinationCountries(nextDestinations);
      const nextDestination =
        (destinationParam && nextDestinations.includes(destinationParam) ? destinationParam : "") ||
        nextDestinations[0] ||
        "";
      setActiveDestination(nextDestination);
      updateQueryParams({ source: serviceAreaId, destination: nextDestination });
    } catch (err) {
      setDestinationCountries([]);
      setActiveDestination("");
      void messageApi.error("Unable to load rate priorities.");
    } finally {
      setLoading(false);
    }
  };

  const hydratePrioritySummaries = async (nextPage = page, nextPageSize = pageSize) => {
    try {
      const summaryRes = (await getApi(ApiUrl.ratePriority.get_summary, {
        page: nextPage,
        pageSize: nextPageSize,
      })) as { data?: IRatePrioritySummaryPaginated };
      setPrioritySummaries(summaryRes?.data?.docs || []);
      setSummaryTotalDocs(summaryRes?.data?.totalDocs || 0);
    } catch (err) {
      setPrioritySummaries([]);
      setSummaryTotalDocs(0);
      void messageApi.error("Unable to load saved priority combinations.");
    }
  };

  const hydrateServiceRegions = async (destinationCountry: CountryType) => {
    setLoading(true);
    try {
      const serviceRegionRes = (await getApi(ApiUrl.ratePriority.get_serviceRegions, {
        destinationCountry,
      })) as { data?: IRatePriorityServiceRegionGroup[] };
      const nextServiceRegionIds = (serviceRegionRes?.data || []).flatMap((group) =>
        (group.zones || []).map((zone) => zone._id)
      );
      setAvailableServiceRegionIds(nextServiceRegionIds);
      const hasSelectedServiceArea = serviceAreaId && nextServiceRegionIds.includes(serviceAreaId);
      const nextServiceAreaId = hasSelectedServiceArea ? serviceAreaId : "";

      if (nextServiceAreaId !== serviceAreaId) {
        setEligibleVendors([]);
        setSelectedVendors([]);
        setActivePriority(null);
      }
      updateQueryParams({ source: nextServiceAreaId, destination: destinationCountry });
    } catch (err) {
      setAvailableServiceRegionIds([]);
      setActivePriority(null);
      setEligibleVendors([]);
      setSelectedVendors([]);
      void messageApi.error("Unable to load service regions.");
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
        ...(nextServiceAreaId ? { serviceArea: nextServiceAreaId } : {}),
        destinationCountry,
      })) as { data?: IRatePriority | null };
      const detail = detailRes?.data || null;
      setActivePriority(detail);
      setSelectedVendors(
        (detail?.vendors || [])
          .map((item) => getVendorValue(item.vendor))
          .filter((vendor): vendor is PriorityVendor => Boolean(vendor))
      );
    } catch (err) {
      setActivePriority(null);
      setEligibleVendors([]);
      setSelectedVendors([]);
      void messageApi.error("Unable to load priority for this route.");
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
        ...(nextServiceAreaId ? { serviceArea: nextServiceAreaId } : {}),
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

  const refreshEditorState = async () => {
    if (!activeDestination || isLoading || isSaving || deletingPriorityId !== null) return;

    setVendorQuery("");
    setVendorPage(1);
    setVendorDropdownOpen(false);

    await hydratePriorityDetail(serviceAreaId, activeDestination);
    await hydrateEligibleVendors(serviceAreaId, activeDestination);
  };

  const savePriority = async () => {
    if (!activeDestination || !selectedVendors.length || isLoading || hasInvalidSelectedVendors) {
      return;
    }
    setSaving(true);
    try {
      const res = await putApi(ApiUrl.ratePriority.put_save, {
        ...(serviceAreaId ? { serviceArea: serviceAreaId } : {}),
        destinationCountry: activeDestination,
        vendors: selectedVendors.map((vendor, index) => ({
          vendor: vendor._id,
          priority: index + 1,
        })),
      });
      const savedPriority = res?.data as IRatePriority;
      setActivePriority(savedPriority);
      void hydratePrioritySummaries(page, pageSize);
      void messageApi.success("Rate priority saved.");
    } catch (err) {
      void messageApi.error("Unable to save rate priority.");
    } finally {
      setSaving(false);
    }
  };

  const handleDestinationChange = (destinationCountry: CountryType) => {
    setActiveDestination(destinationCountry);
    updateQueryParams({ source: serviceAreaId, destination: destinationCountry });
    setVendorQuery("");
    setVendorPage(1);
    setVendorDropdownOpen(false);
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
    const nextValue = nextPath[nextPath.length - 1] || "";
    const nextServiceAreaId = nextValue === MY_LOCATION_CASCADER_VALUE ? "" : nextValue;
    setEligibleVendors([]);
    setSelectedVendors([]);
    setActivePriority(null);
    setVendorQuery("");
    setVendorPage(1);
    setVendorDropdownOpen(false);
    updateQueryParams({ source: nextServiceAreaId, destination: activeDestination });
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

  const removePrioritySummary = async (priority: IRatePrioritySummary) => {
    if (!priority?._id || deletingPriorityId === priority._id) return;

    setDeletingPriorityId(priority._id);
    try {
      await deleteApi(ApiUrl.ratePriority.delete_remove(priority._id));

      const isActiveSelection =
        activeDestination === priority.destinationCountry &&
        (serviceAreaId || "") === (priority.serviceArea?._id || "");

      if (isActiveSelection) {
        setActivePriority(null);
        setSelectedVendors([]);
        setVendorQuery("");
        setVendorPage(1);
        setVendorDropdownOpen(false);
      }

      void hydratePrioritySummaries(page, pageSize);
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

  const prioritySummaryColumns: ITableColumns<IRatePrioritySummary>[] = [
    {
      title: "Route",
      key: "route",
      render: (_value, record) => (
        <button
          type="button"
          className="text-left"
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            handleSummaryRowClick(record);
          }}
        >
          <div className="font-medium text-gray-900 transition group-hover:text-black">
            {capitalizeFirstLetter(record.sourceCountry)} to{" "}
            {capitalizeFirstLetter(record.destinationCountry)}
          </div>
          <div className="text-xs text-gray-500">
            {record.serviceArea?.name || "All Nepal service regions"}
          </div>
        </button>
      ),
    },
    {
      title: "Scope",
      key: "scope",
      render: (_value, record) => (record.serviceArea?.name ? "Service region" : "Default route"),
    },
    {
      title: "Vendors",
      dataIndex: "vendorCount",
      width: 120,
      render: (value: number | undefined) => value || 0,
    },
    {
      title: "Updated",
      dataIndex: "updatedAt",
      width: 180,
      render: (value: string | number | Date | undefined) =>
        value ? new Date(value).toLocaleString() : "-",
    },
    {
      title: "Action",
      key: "action",
      width: 96,
      render: (_value, record) => (
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-red-50 hover:text-red-600"
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            Modal.confirm({
              title: "Delete rate priority",
              content: `Delete priority for ${capitalizeFirstLetter(
                record.sourceCountry
              )} to ${capitalizeFirstLetter(record.destinationCountry)}${
                record.serviceArea?.name ? ` in ${record.serviceArea.name}` : ""
              }?`,
              okText: "Delete",
              okButtonProps: { danger: true, loading: deletingPriorityId === record._id },
              onOk: async () => {
                await removePrioritySummary(record);
              },
            });
          }}
          aria-label="Delete rate priority"
        >
          <FiTrash2 />
        </button>
      ),
    },
  ];

  const handleSummaryRowClick = (record: IRatePrioritySummary) => {
    setActiveDestination(record.destinationCountry);
    setAvailableServiceRegionIds((current) =>
      record.serviceArea?._id && !current.includes(record.serviceArea._id)
        ? [...current, record.serviceArea._id]
        : current
    );
    updateQueryParams({
      source: record.serviceArea?._id || "",
      destination: record.destinationCountry,
    });

    window.setTimeout(() => {
      editorSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 80);
  };

  return (
    <PageTemplate backLink={PageLinks.dashboard.more} title="Rate Priority">
      {contextHolder}
      <div className="flex flex-col gap-3 pb-4">
        <div className="rounded-xl bg-white">
          <div className="h-[380px] overflow-hidden rounded-xl border border-gray-100">
            <MyTable
              columns={prioritySummaryColumns}
              data={prioritySummaries.map((item) => ({ ...item, key: item._id }))}
              isLoading={isLoading}
              scrollY={270}
              onRowClickHandler={(record) => handleSummaryRowClick(record as IRatePrioritySummary)}
              pagination={{
                currentPage: page,
                totalDocs: summaryTotalDocs,
                pageSize,
                pageSizeOptions: PAGE_SIZE_OPTIONS,
                onChange: handlePaginationChange,
              }}
            />
          </div>
        </div>

        <div ref={editorSectionRef} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 rounded-xl border border-gray-100 bg-white p-4 md:grid-cols-[minmax(220px,320px)_minmax(280px,420px)_auto] md:items-end">
            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium">
                Destination Country <span className="text-red-500">*</span>
              </span>
              <Select
                disabled={!destinationCountries.length}
                value={activeDestination || undefined}
                onChange={handleDestinationChange}
                placeholder="Select destination country"
                options={destinationCountries.map((country) => ({
                  value: country,
                  label: countryLabelMap[country] || capitalizeFirstLetter(country),
                }))}
                showSearch
                optionFilterProp="label"
              />
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium">
                Service Region <span className="text-gray-400">(Optional)</span>
              </span>
              <Cascader
                options={filteredLocationOptions}
                value={selectedPath}
                onChange={(value) => handleServiceAreaChange(value as string[])}
                placeholder={
                  activeDestination
                    ? "Select service region for this destination"
                    : "Select destination country first"
                }
                changeOnSelect={false}
                showSearch
                className="w-full"
                disabled={!activeDestination || !filteredLocationOptions?.length}
              />
            </div>
            <div className="flex justify-start gap-2 md:justify-end">
              <MyButton
                name=""
                variant="outlined"
                iconType={AppIconType.REFRESH}
                disabled={
                  !activeDestination || isLoading || isSaving || deletingPriorityId !== null
                }
                onClick={() => void refreshEditorState()}
                size={"middle"}
                className="min-w-[42px] rounded-xl border-gray-200 bg-white text-gray-600 shadow-none hover:border-gray-300 hover:text-gray-900"
                aria-label="Refresh rate priority"
                title="Refresh rate priority"
              />
              <MyButton
                name="Save Priority"
                disabled={
                  !activeDestination ||
                  !selectedVendors.length ||
                  isLoading ||
                  isSaving ||
                  deletingPriorityId !== null ||
                  hasInvalidSelectedVendors
                }
                loading={isSaving}
                onClick={() => void savePriority()}
                size={"middle"}
              />
            </div>
          </div>

          {activeDestination ? (
            <div className="flex flex-col gap-4 rounded-xl border border-gray-100 bg-white p-4">
              <div className="grid min-h-0 grid-cols-1 gap-5 lg:grid-cols-[360px_minmax(0,1fr)]">
                <div className="flex flex-col gap-3">
                  <span className="text-sm font-medium">Add Vendors</span>
                  <Select
                    key={`${serviceAreaId || "all-service-regions"}-${
                      activeDestination || "no-destination"
                    }`}
                    open={isVendorDropdownOpen}
                    value={undefined}
                    onChange={addVendor}
                    onSearch={setVendorQuery}
                    onFocus={() => setVendorDropdownOpen(true)}
                    onClick={() => setVendorDropdownOpen(true)}
                    onDropdownVisibleChange={setVendorDropdownOpen}
                    placeholder={
                      serviceAreaId
                        ? "Search and add vendor for this service region"
                        : "Search and add vendor for all Nepal service regions"
                    }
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
                  {hasInvalidSelectedVendors ? (
                    <div className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-3 text-sm text-amber-800">
                      <div className="flex items-start gap-2.5">
                        <FiAlertTriangle className="mt-0.5 shrink-0 text-base text-amber-600" />
                        <div>
                          <div className="font-medium text-amber-900">
                            Resolve vendor region mismatch before saving
                          </div>
                          <div className="mt-1 text-amber-700">
                            {invalidSelectedVendors.length} vendor
                            {invalidSelectedVendors.length === 1 ? " is" : "s are"} outside{" "}
                            {serviceArea?.name
                              ? `the selected service region ${serviceArea.name}`
                              : "the selected service region"}
                            . Remove or replace the flagged vendor
                            {invalidSelectedVendors.length === 1 ? "" : "s"} to continue.
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>

                <PriorityList
                  vendors={selectedVendors}
                  invalidVendorIds={invalidSelectedVendorIds}
                  serviceAreaName={serviceArea?.name}
                  onReorder={setSelectedVendors}
                  onMove={moveVendor}
                  onRemove={removeVendor}
                />
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-gray-200 bg-white p-8">
              <Empty description="Select a destination country to begin." />
            </div>
          )}
        </div>
      </div>
    </PageTemplate>
  );
}

function PriorityList({
  vendors,
  invalidVendorIds,
  serviceAreaName,
  onReorder,
  onMove,
  onRemove,
}: {
  vendors: PriorityVendor[];
  invalidVendorIds: Set<string>;
  serviceAreaName?: string;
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
    <div className="min-h-0 overflow-y-auto pr-1 pb-8">
      <Reorder.Group
        axis="y"
        values={vendors}
        onReorder={onReorder}
        className="flex flex-col gap-4 pb-6"
      >
        {vendors.map((vendor, index) => {
          const isFirst = index === 0;
          const isLast = index === vendors.length - 1;
          const isInvalid = invalidVendorIds.has(vendor._id);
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
              className={`rounded-lg border bg-white shadow-sm ${
                isInvalid
                  ? "border-yellow-300 bg-yellow-50/40 shadow-[0_10px_24px_rgba(234,179,8,0.12)]"
                  : "border-gray-100"
              }`}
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
                  <div className="flex items-center gap-2">
                    <div className="truncate font-medium">{vendor.name || vendor.legalName}</div>
                    {isInvalid ? (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-yellow-100  ml-2 px-2 py-0.5 text-[11px] font-medium text-yellow-800">
                        <FiAlertTriangle className="text-[11px]" />
                        Region mismatch
                      </span>
                    ) : null}
                  </div>
                  <div className="truncate text-xs text-gray-500">{vendor.legalName || "-"}</div>
                  <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-500">
                    <span className="truncate">{vendor.primaryEmail || "-"}</span>
                    <span className="truncate">{vendor.phone || "-"}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {isInvalid ? (
                    <Tooltip
                      title={`This vendor does not belong to ${
                        serviceAreaName || "the selected service region"
                      } and must be removed before saving.`}
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg text-yellow-700 transition hover:bg-yellow-100 hover:text-yellow-800">
                        <FiAlertTriangle />
                      </span>
                    </Tooltip>
                  ) : null}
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

const buildLocationOptions = (locations: IDeliveryLocation[]): CascaderProps["options"] => {
  const regions = locations.filter(
    (location) => location.nodeType === DeliveryLocationTypeEnum.REGION
  );
  const subZones = locations.filter(
    (location) => location.nodeType === DeliveryLocationTypeEnum.SUB_ZONE
  );

  return regions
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
    .filter(Boolean) as CascaderProps["options"];
};

const addMyLocationOption = (options: CascaderProps["options"]): CascaderProps["options"] => [
  {
    label: (
      <span className="inline-flex items-center gap-2">
        <FiMapPin className="text-blue-500" />
        <span>My Location</span>
      </span>
    ),
    value: MY_LOCATION_CASCADER_VALUE,
  },
  ...(options || []),
];

const filterLocationOptionsByLeafIds = (
  options: CascaderProps["options"],
  allowedLeafIds: Set<string>
): CascaderProps["options"] => {
  if (!allowedLeafIds.size) return [];

  const filterOptions = (items: CascaderProps["options"]): CascaderProps["options"] =>
    (items || [])
      .map((item) => {
        const currentValue = String(item?.value || "");
        const children = filterOptions(item?.children);
        if (allowedLeafIds.has(currentValue) || children.length) {
          return {
            ...item,
            children: children.length ? children : undefined,
          };
        }
        return null;
      })
      .filter(Boolean) as CascaderProps["options"];

  return filterOptions(options);
};

const getValidCountryType = (value: string | null): CountryType | "" => {
  if (!value) return "";
  return Object.values(CountryType).includes(value as CountryType) ? (value as CountryType) : "";
};

const buildSelectedPath = (serviceAreaId: string, locations: IDeliveryLocation[]): string[] => {
  const deliveryLocationMap = new Map(locations.map((location) => [location._id, location]));
  const serviceArea = deliveryLocationMap.get(serviceAreaId);
  if (!serviceArea) return [];

  const hierarchyPath = [serviceArea.resolvedHierarchy?.region?._id, serviceArea._id].filter(
    (value): value is string => Boolean(value)
  );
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
