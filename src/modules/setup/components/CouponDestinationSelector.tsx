import React, { useState, useEffect, useContext, useMemo, useRef } from "react";
import { Select, Tag } from "antd";
import { DownOutlined, InfoCircleOutlined, RightOutlined } from "@ant-design/icons";
import { LocationIcon, MyInput, PackageBox } from "components";
import { ICarrier } from "interfaces";
import { useFormikContext } from "formik";
import { CourierRateContext } from "modules/vendor/context";
import { capitalizeFirstLetter } from "utils";
import { OptionContext } from "context";
import {
  buildCouponSourceGroups,
  getCouponSelectedRateIds,
  getInitialCouponSelectionState,
} from "./couponCourierRateUtils";
import CouponDestinationSelectorSkeleton from "./CouponDestinationSelectorSkeleton";

type CouponSelectionState = Record<string, string[]>;

const EMPTY_SELECTION_STATE: CouponSelectionState = {};

function CouponDestinationSelector() {
  const { values, setFieldValue } = useFormikContext<any>();
  const { getListHandler, lists, isLoading } = useContext(CourierRateContext);
  const {
    optionObject: { deliveryTypeObject },
    options: { carriers: carrierOptions },
  } = useContext(OptionContext);

  const [expandedKeys, setExpandedKeys] = useState<string[]>([]);
  const [visibleDeliveryTypes, setVisibleDeliveryTypes] =
    useState<CouponSelectionState>(EMPTY_SELECTION_STATE);
  const [selectedCourierRateIds, setSelectedCourierRateIds] =
    useState<CouponSelectionState>(EMPTY_SELECTION_STATE);
  const [selectedSourceCountry, setSelectedSourceCountry] = useState<string>();
  const [isCardExpanded, setIsCardExpanded] = useState(true);
  const initializedRef = useRef(false);
  const cardStateInitializedRef = useRef(false);
  const lastSyncedCourierRateIdsRef = useRef("");
  const previousVendorIdRef = useRef<string>();

  const excludeHandlingCharge = values?.courierOffer?.excludeHandlingCharge || false;
  const existingCourierRateIds: string[] = values?.courierOffer?.courierRateIds || [];
  const isEditMode = Boolean(values?._id);
  const singleVendorId =
    Array.isArray(values?.vendor) && values.vendor.length === 1 ? values.vendor[0] : undefined;
  const existingCourierRateIdsKey = useMemo(
    () => [...existingCourierRateIds].sort().join(","),
    [existingCourierRateIds]
  );

  const resetSelectionState = () => {
    initializedRef.current = false;
    setExpandedKeys([]);
    setVisibleDeliveryTypes(EMPTY_SELECTION_STATE);
    setSelectedCourierRateIds(EMPTY_SELECTION_STATE);
    setSelectedSourceCountry(undefined);
  };

  useEffect(() => {
    if (cardStateInitializedRef.current) return;

    setIsCardExpanded(!isEditMode);
    cardStateInitializedRef.current = true;
  }, [isEditMode]);

  useEffect(() => {
    if (!singleVendorId) return;
    if (previousVendorIdRef.current === singleVendorId) return;

    previousVendorIdRef.current = singleVendorId;
    resetSelectionState();
    getListHandler({ vendor: singleVendorId });
  }, [getListHandler, singleVendorId]);

  useEffect(() => {
    if (singleVendorId) return;

    previousVendorIdRef.current = undefined;
    resetSelectionState();
  }, [singleVendorId]);

  const sourceGroups = useMemo(
    () => buildCouponSourceGroups(lists?.docs || [], carrierOptions || []),
    [carrierOptions, lists?.docs]
  );

  const sourceCountryOptions = useMemo(
    () =>
      sourceGroups.map((group) => ({
        label: capitalizeFirstLetter(group.sourceCountry),
        value: group.sourceCountry,
      })),
    [sourceGroups]
  );

  const sourceGroupObject = useMemo(
    () =>
      sourceGroups.reduce(
        (acc, group) => {
          acc[group.sourceCountry] = group.countries;
          return acc;
        },
        {} as Record<string, (typeof sourceGroups)[number]["countries"]>
      ),
    [sourceGroups]
  );

  useEffect(() => {
    if (!sourceGroups.length) {
      setSelectedSourceCountry(undefined);
      return;
    }

    setSelectedSourceCountry((current) => {
      if (current && sourceGroupObject[current]) return current;
      return sourceGroups[0]?.sourceCountry;
    });
  }, [sourceGroupObject, sourceGroups]);

  useEffect(() => {
    if (initializedRef.current) return;
    if (!lists?.docs?.length) return;

    const initialSelections = getInitialCouponSelectionState(lists.docs, existingCourierRateIds);

    setVisibleDeliveryTypes(initialSelections.visibleDeliveryTypes);
    setSelectedCourierRateIds(initialSelections.selectedCourierRateIdsByCountry);
    setSelectedSourceCountry(
      initialSelections.initialSourceCountry || sourceGroups[0]?.sourceCountry || undefined
    );
    initializedRef.current = true;
  }, [existingCourierRateIdsKey, lists?.docs, sourceGroups]);

  const countries = useMemo(() => {
    if (!selectedSourceCountry) return [];
    return sourceGroupObject[selectedSourceCountry] || [];
  }, [selectedSourceCountry, sourceGroupObject]);

  useEffect(() => {
    const ids = getCouponSelectedRateIds(selectedCourierRateIds);
    const idsKey = [...ids].sort().join(",");

    if (idsKey === lastSyncedCourierRateIdsRef.current) return;

    lastSyncedCourierRateIdsRef.current = idsKey;
    setFieldValue("courierOffer.courierRateIds", ids);
  }, [selectedCourierRateIds, setFieldValue]);

  const toggleExpand = (countryKey: string) => {
    setExpandedKeys((prev) =>
      prev.includes(countryKey) ? prev.filter((key) => key !== countryKey) : [...prev, countryKey]
    );
  };

  const getCountryCarrierRateIds = (country: (typeof countries)[number]) =>
    (Object.values(country.carriers) as ICarrier[][])
      .flat()
      .map((carrier) => carrier.courierRateId);

  const toggleDeliveryTypeVisibility = (countryKey: string, typeId: string) => {
    setVisibleDeliveryTypes((prev) => {
      const current = prev[countryKey] || [];

      return {
        ...prev,
        [countryKey]: current.includes(typeId)
          ? current.filter((value) => value !== typeId)
          : [...current, typeId],
      };
    });
  };

  const toggleCourierRate = (countryKey: string, courierRateId: string) => {
    setSelectedCourierRateIds((prev) => {
      const current = prev[countryKey] || [];
      const next = current.includes(courierRateId)
        ? current.filter((id) => id !== courierRateId)
        : [...current, courierRateId];

      return {
        ...prev,
        [countryKey]: next,
      };
    });
  };

  const selectAllCarriers = (countryKey: string, carriers: ICarrier[]) => {
    const allCourierRateIds = carriers.map((carrier) => carrier.courierRateId);

    setSelectedCourierRateIds((prev) => {
      const current = prev[countryKey] || [];
      const allSelected = allCourierRateIds.every((id) => current.includes(id));

      return {
        ...prev,
        [countryKey]: allSelected
          ? current.filter((id) => !allCourierRateIds.includes(id))
          : [...new Set([...current, ...allCourierRateIds])],
      };
    });
  };

  const collapsedSummary = useMemo(() => {
    const selectedCountries = countries
      .map((country) => ({
        name: country.name,
        appliedCount: (selectedCourierRateIds[country.key] || []).length,
      }))
      .filter((country) => country.appliedCount > 0);

    const totalAppliedRates = selectedCountries.reduce(
      (total, country) => total + country.appliedCount,
      0
    );

    return {
      selectedCountries,
      totalAppliedRates,
    };
  }, [countries, selectedCourierRateIds]);
  const getAppliedCount = (countryKey: string) => (selectedCourierRateIds[countryKey] || []).length;
  const shouldShowLoadingState =
    Boolean(singleVendorId) && (isLoading || (!initializedRef.current && !lists?.docs?.length));

  if (!sourceCountryOptions.length) {
    if (shouldShowLoadingState) {
      return <CouponDestinationSelectorSkeleton />;
    }

    return <div className="p-4 text-sm text-gray-500">No courier rates available</div>;
  }

  return (
    <div className="rounded-xl overflow-hidden">
      <div className="flex items-center bg-[#4B5563] px-4 py-4 gap-4">
        <div className="flex items-center gap-2 text-white min-w-[140px]">
          <LocationIcon className="ml-3" />
          <span className="text-sm font-medium">Source Country</span>
        </div>

        <Select
          value={selectedSourceCountry}
          size="large"
          className="flex-1 !bg-white !rounded-md !text-black"
          popupClassName="!bg-white !text-black"
          options={sourceCountryOptions}
          onChange={(value) => setSelectedSourceCountry(value)}
        />

        <button
          type="button"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-white/10 text-white"
          onClick={() => setIsCardExpanded((prev) => !prev)}
        >
          <DownOutlined
            className={`transition-transform duration-200 ${isCardExpanded ? "" : "-rotate-90"}`}
          />
        </button>
      </div>

      {!isCardExpanded && collapsedSummary.selectedCountries.length > 0 && (
        <div className="bg-white px-4 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase text-gray-400">Selected</span>
            <span className="rounded-full bg-black px-3 py-1 text-xs font-semibold text-white">
              {collapsedSummary.totalAppliedRates} applied
            </span>
            {collapsedSummary.selectedCountries.map((country) => (
              <span
                key={country.name}
                className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700"
              >
                {capitalizeFirstLetter(country.name)} ({country.appliedCount})
              </span>
            ))}
          </div>
        </div>
      )}

      {isCardExpanded && (
        <>
          <div className="flex justify-end px-2 py-4 bg-white ">
            <MyInput
              name="selectAllCarrier"
              inputType="checkbox"
              label="Apply to all courier rates"
              checked={(() => {
                const countriesWithRates = countries.filter(
                  (country) => getCountryCarrierRateIds(country).length > 0
                );
                if (!countriesWithRates.length) return false;
                return countriesWithRates.every((country) => {
                  const allCourierRateIds = getCountryCarrierRateIds(country);
                  return allCourierRateIds.every((id) =>
                    (selectedCourierRateIds[country.key] || []).includes(id)
                  );
                });
              })()}
              onChange={(isChecked) => {
                if (isChecked) {
                  const allCourierRates = countries.reduce(
                    (acc, country) => {
                      acc[country.key] = getCountryCarrierRateIds(country);
                      return acc;
                    },
                    {} as Record<string, string[]>
                  );

                  const allVisibleTypes = countries.reduce(
                    (acc, country) => {
                      acc[country.key] = [...country.deliveryTypes];
                      return acc;
                    },
                    {} as Record<string, string[]>
                  );

                  setSelectedCourierRateIds((prev) => ({
                    ...prev,
                    ...allCourierRates,
                  }));
                  setVisibleDeliveryTypes((prev) => ({
                    ...prev,
                    ...allVisibleTypes,
                  }));
                  setExpandedKeys(countries.map((country) => country.key));
                } else {
                  setSelectedCourierRateIds((prev) => {
                    const next = { ...prev };
                    countries.forEach((country) => {
                      next[country.key] = [];
                    });
                    return next;
                  });
                }
              }}
            />
          </div>

          <div className="bg-white">
            {countries.map((country) => {
              const isExpanded = expandedKeys.includes(country.key);
              const activeDeliveryTypes = visibleDeliveryTypes[country.key] || [];
              const allCourierRateIds = getCountryCarrierRateIds(country);
              const allCountryRatesSelected =
                allCourierRateIds.length > 0 &&
                allCourierRateIds.every((id) =>
                  (selectedCourierRateIds[country.key] || []).includes(id)
                );

              return (
                <div key={country.key} className="px-4 py-3">
                  <div className="flex items-center gap-4 justify-between">
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => toggleExpand(country.key)}
                        className="text-gray-500 w-4"
                      >
                        {isExpanded ? <DownOutlined /> : <RightOutlined />}
                      </button>

                      <MyInput
                        inputType="checkbox"
                        name={`destination_${country.key}`}
                        checked={allCountryRatesSelected}
                        onChange={(isChecked) => {
                          setSelectedCourierRateIds((prev) => ({
                            ...prev,
                            [country.key]: isChecked ? allCourierRateIds : [],
                          }));
                          setVisibleDeliveryTypes((prev) => ({
                            ...prev,
                            [country.key]: isChecked
                              ? [...country.deliveryTypes]
                              : prev[country.key] || [],
                          }));

                          if (isChecked && !expandedKeys.includes(country.key)) {
                            toggleExpand(country.key);
                          }
                        }}
                      />

                      <div className="flex flex-col">
                        <span className="text-sm font-medium">
                          {capitalizeFirstLetter(country.name)}
                        </span>
                        <span className="text-xs text-gray-400">
                          {country.deliveryCount} delivery types available
                        </span>
                      </div>
                    </div>

                    {getAppliedCount(country.key) > 0 && (
                      <span className="text-xs font-semibold bg-black text-white rounded-md px-3 py-1">
                        {getAppliedCount(country.key)} APPLIED
                      </span>
                    )}
                  </div>

                  {isExpanded && (
                    <div className="ml-16 mt-3 space-y-3">
                      <span className="text-xs font-semibold text-gray-400 uppercase">
                        Delivery Types
                      </span>

                      <div className="flex flex-wrap gap-2">
                        {country.deliveryTypes.map((typeId) => (
                          <Tag
                            key={typeId}
                            onClick={() => toggleDeliveryTypeVisibility(country.key, typeId)}
                            className={`cursor-pointer rounded-2xl ${
                              activeDeliveryTypes.includes(typeId)
                                ? "bg-black text-white"
                                : "bg-gray-100"
                            }`}
                          >
                            {deliveryTypeObject[typeId]?.name || typeId}
                          </Tag>
                        ))}
                      </div>

                      {activeDeliveryTypes.map((typeId) => {
                        const carriers = country.carriers[typeId] || [];
                        if (!carriers.length) return null;

                        const selectedRateIds = selectedCourierRateIds[country.key] || [];
                        const carrierRateIds = carriers.map((carrier) => carrier.courierRateId);
                        const isAllSelected = carrierRateIds.every((id) =>
                          selectedRateIds.includes(id)
                        );

                        return (
                          <div key={typeId} className="ml-3">
                            <div className="flex justify-between mb-2">
                              <span className="text-xs text-gray-400 uppercase">
                                {deliveryTypeObject[typeId]?.name || typeId} Delivery Types
                              </span>

                              <button
                                type="button"
                                onClick={() => selectAllCarriers(country.key, carriers)}
                                className="text-xs uppercase"
                              >
                                {isAllSelected ? "Clear All" : "Select All"}
                              </button>
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                              {carriers.map((carrier) => {
                                const isChecked = selectedRateIds.includes(carrier.courierRateId);

                                return (
                                  <div
                                    key={carrier.courierRateId}
                                    className={`flex items-center gap-2 border p-2 cursor-pointer rounded-md ${
                                      isChecked ? "bg-[#F3F3F3]" : ""
                                    }`}
                                    onClick={() =>
                                      toggleCourierRate(country.key, carrier.courierRateId)
                                    }
                                  >
                                    <MyInput
                                      name=""
                                      inputType="checkbox"
                                      checked={isChecked}
                                      readOnly
                                    />

                                    <div className="flex flex-col">
                                      <span className="text-sm">{carrier.name}</span>
                                      <div className="text-xs text-gray-400 flex gap-1 ">
                                        <PackageBox />
                                        <span className="text-xs text-gray-500">
                                          Rs.{carrier.baseCharge}
                                        </span>
                                        <div className="flex items-center gap-1 bg-[#EAEAEA] rounded-2xl px-[6px] py-[0.5px]">
                                          <InfoCircleOutlined />
                                          {excludeHandlingCharge && (
                                            <span className="text-xs text-gray-600">
                                              Handling Charge
                                            </span>
                                          )}
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

export default CouponDestinationSelector;
