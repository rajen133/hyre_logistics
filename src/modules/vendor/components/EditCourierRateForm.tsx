import { Badge } from "antd";
import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { useFormikContext } from "formik";
import { useSearchParams } from "react-router-dom";
import { MyButton, MyInput, MyTab } from "components";
import { ICountryShippingRateForm, ICourierDeliveryRateForm, ICourierRateForm } from "../interface";
import { OptionContext } from "context";
import { capitalizeFirstLetter, getCountryOptions, getIconsHandler, getVendorOptions } from "utils";
import { CourierRateContext } from "../context";
import { CourierRateFormik, mapCourierRatesToPayload } from "../helpers";
import { AppIconType, VendorUserTypeEnum } from "interfaces";
import { useAuthorization } from "hooks";
import DeliveryTypeComponent from "./CourierRateDeliveryTypeList";
import CourierRateInputForm from "./CourierRateInputForm";
import CourierRateViewDetails from "./CourierRateViewDetails";
import ReadOnlyField from "./ReadOnlyField";
import { getCourierRateValidityState, sortVendorsByName } from "./courierRateFormUtils";

function EditCourierRateForm({
  forceView,
  showVendorInput = true,
  allowCreate,
  allowManage,
}: {
  forceView?: boolean;
  showVendorInput?: boolean;
  allowCreate?: boolean;
  allowManage?: boolean;
}) {
  const { values, setFieldValue } = useFormikContext<ICourierRateForm>();
  const { isVendor } = useAuthorization();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCountryIndex = values?.selectedCountryIndex;
  const selectedDeliveryIndex = values?.selectedDeliveryIndex;

  const setDeliveryIndex = async (index: string) => {
    await setFieldValue("selectedDeliveryIndex", index);
  };
  const setCountryIndex = async (index: string) => {
    await setFieldValue("selectedCountryIndex", index);
  };

  const {
    options: { vendors, restrictedGroups },
    handlers: { getRestrictedGroupOptions: fetchRestrictedGroupOptions },
  } = useContext(OptionContext);
  const { getListHandler, lists, isLoading } = useContext(CourierRateContext);
  const viewOnly = forceView ?? isVendor;
  const isEditMode = values?.mode === "update";
  const isViewMode = Boolean(forceView);
  const canCreate = (allowCreate ?? !isVendor) && !isEditMode;
  const canManage = (allowManage ?? !isVendor) && !isEditMode;
  const [isCountryInitialized, setIsCountryInitialized] = useState(false);
  const [isDeliveryInitialized, setIsDeliveryInitialized] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const [hasHydratedVendor, setHasHydratedVendor] = useState(false);
  const lastHydratedKeyRef = useRef<string>("");
  const lastListFetchKeyRef = useRef<string>("");
  const prevVendorRef = useRef<string | undefined>(undefined);
  const hasFetchedRestrictedRef = useRef(false);
  const vendorParam = searchParams.get("vendor") || "";
  const countryParam = searchParams.get("country") || "";
  const deliveryParam = searchParams.get("delivery") || "";
  const modeParam = searchParams.get("mode") || "";

  const updateSearchParams = (updates: Record<string, string | null | undefined>) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        Object.entries(updates).forEach(([key, value]) => {
          if (!value) {
            next.delete(key);
            return;
          }
          next.set(key, value);
        });
        if (next.toString() === prev.toString()) {
          return prev;
        }
        return next;
      },
      {
        replace: true,
      }
    );
  };

  const parseIndex = (value: string, max: number) => {
    if (value === "") return null;
    const parsed = Number(value);
    if (!Number.isInteger(parsed)) return null;
    if (parsed < 0 || parsed >= max) return null;
    return parsed;
  };

  const getCountryId = (country?: ICountryShippingRateForm) => {
    return country?.destinationCountry || "";
  };

  const getDeliveryId = (delivery?: ICourierDeliveryRateForm) => {
    return delivery?._id || delivery?.deliveryType || "";
  };

  const resolveCountryIndex = (value: string, countries: ICountryShippingRateForm[]) => {
    const parsed = parseIndex(value, countries?.length || 0);
    if (parsed !== null) return parsed;
    if (!value) return null;
    const byDestination = countries?.findIndex((country) => country?.destinationCountry === value);
    return byDestination >= 0 ? byDestination : null;
  };

  const resolveDeliveryIndex = (value: string, deliveryList: ICourierDeliveryRateForm[]) => {
    const parsed = parseIndex(value, deliveryList?.length || 0);
    if (parsed !== null) return parsed;
    if (!value) return null;
    const byId = deliveryList?.findIndex((delivery) => delivery?._id === value);
    if (byId >= 0) return byId;
    const byType = deliveryList?.findIndex((delivery) => delivery?.deliveryType === value);
    return byType >= 0 ? byType : null;
  };

  useEffect(() => {
    (async () => {
      if (!values?.vendor) return;
      const fetchKey = values.vendor;
      if (lastListFetchKeyRef.current === fetchKey) return;
      lastListFetchKeyRef.current = fetchKey;
      await getListHandler({ vendor: values?.vendor });
    })();
  }, [getListHandler, values?.vendor]);
  useEffect(() => {
    setIsCountryInitialized(false);
    setIsDeliveryInitialized(false);
    setIsHydrated(false);
    lastListFetchKeyRef.current = "";
    if (prevVendorRef.current && prevVendorRef.current !== values?.vendor) {
      lastHydratedKeyRef.current = "";
      setCountryIndex("");
      setDeliveryIndex("");
      setFieldValue("activeCountryId", "");
      setFieldValue("activeDeliveryTypeId", "");
      updateSearchParams({
        country: null,
        delivery: null,
      });
    }
    prevVendorRef.current = values?.vendor;
  }, [values?.vendor]);
  useEffect(() => {
    if (restrictedGroups?.length) {
      hasFetchedRestrictedRef.current = true;
      return;
    }
    if (hasFetchedRestrictedRef.current) return;
    hasFetchedRestrictedRef.current = true;
    fetchRestrictedGroupOptions();
  }, [restrictedGroups?.length]);
  useEffect(() => {
    if (isVendor) return;
    if (!vendorParam) return;
    if (hasHydratedVendor) return;
    if (!vendors || vendors.length === 0) return;
    const vendorExists = vendors?.some((vendor) => vendor?._id === vendorParam);
    if (vendorExists) {
      if (!values?.vendor) {
        setFieldValue("vendor", vendorParam);
      } else if (values?.vendor === vendorParam) {
        setHasHydratedVendor(true);
      }
      return;
    }
    if (values?.vendor && values?.vendor === vendorParam) {
      setFieldValue("vendor", "");
    }
    setCountryIndex("");
    setDeliveryIndex("");
    updateSearchParams({
      vendor: null,
      country: null,
      delivery: null,
    });
    setHasHydratedVendor(true);
  }, [vendorParam, vendors, viewOnly, hasHydratedVendor]);
  useEffect(() => {
    (async () => {
      if (values?.country?.some((country) => country?.isNew)) {
        if (lastHydratedKeyRef.current && lastHydratedKeyRef.current.startsWith(values?.vendor)) {
          return;
        }
      }
      if (!values?.vendor) {
        lastHydratedKeyRef.current = "";
        if ((values?.country || []).length > 0) {
          await setFieldValue("country", []);
        }
        if (selectedDeliveryIndex !== "") {
          await setDeliveryIndex("");
        }
        if (selectedCountryIndex !== "") {
          await setCountryIndex("");
        }
        setIsCountryInitialized(true);
        return;
      }
      if (isLoading && lists?.docs?.length) {
        return;
      }
      if (!lists || lists?.docs?.length < 1) {
        if (values?.country?.some((country) => country?.isNew)) {
          setIsCountryInitialized(true);
          return;
        }
        lastHydratedKeyRef.current = "";
        if ((values?.country || []).length > 0) {
          await setFieldValue("country", []);
        }
        if (selectedDeliveryIndex !== "") {
          await setDeliveryIndex("");
        }
        if (selectedCountryIndex !== "") {
          await setCountryIndex("");
        }
        setIsCountryInitialized(true);
        return;
      }
      const courierRateCountry = mapCourierRatesToPayload(lists?.docs);
      const nextKey = `${values?.vendor}-${lists?.docs?.length || 0}-${
        lists?.docs?.[0]?._id || ""
      }`;
      if (lastHydratedKeyRef.current !== nextKey) {
        lastHydratedKeyRef.current = nextKey;
        await setFieldValue("country", courierRateCountry);
      }
      const parsedCountryIndex = resolveCountryIndex(countryParam, courierRateCountry || []);
      if (parsedCountryIndex !== null) {
        await setCountryIndex(String(parsedCountryIndex));
        setIsCountryInitialized(true);
        return;
      }
      if (countryParam) {
        await setCountryIndex("");
        await setDeliveryIndex("");
        updateSearchParams({
          country: null,
          delivery: null,
        });
        setIsCountryInitialized(true);
        return;
      }
      if (courierRateCountry?.length > 0) {
        await setCountryIndex("0");
        setIsCountryInitialized(true);
        return;
      }
      setIsCountryInitialized(true);
    })();
  }, [lists, values?.vendor, isLoading, countryParam]);

  useEffect(() => {
    if (!values?.vendor) return;
    if (!isHydrated) return;
    const nextCountry = selectedCountryIndex === "" ? countryParam || null : selectedCountryIndex;
    const nextDelivery =
      selectedDeliveryIndex === "" ? deliveryParam || null : selectedDeliveryIndex;
    updateSearchParams({
      vendor: values?.vendor || null,
      country: values?.activeCountryId || nextCountry,
      delivery: values?.activeDeliveryTypeId || nextDelivery,
      mode: values?.mode || null,
    });
  }, [
    values?.vendor,
    selectedCountryIndex,
    selectedDeliveryIndex,
    isHydrated,
    countryParam,
    deliveryParam,
    values?.activeCountryId,
    values?.activeDeliveryTypeId,
    values?.mode,
  ]);

  const countryList = useMemo(() => {
    return values?.country || [];
  }, [values?.country]);
  const sortedVendors = useMemo(() => sortVendorsByName(vendors), [vendors]);

  useEffect(() => {
    const parsedCountryIndex = parseIndex(selectedCountryIndex || "", countryList?.length || 0);
    if (parsedCountryIndex === null) {
      if (selectedDeliveryIndex) {
        setDeliveryIndex("");
      }
      setIsDeliveryInitialized(true);
      return;
    }
    const deliveryList = countryList?.[parsedCountryIndex]?.delivery || [];
    const parsedSelectedDeliveryIndex = parseIndex(
      selectedDeliveryIndex || "",
      deliveryList?.length || 0
    );
    const parsedDeliveryIndex = resolveDeliveryIndex(deliveryParam, deliveryList || []);
    if (parsedDeliveryIndex !== null) {
      if (selectedDeliveryIndex !== String(parsedDeliveryIndex)) {
        setDeliveryIndex(String(parsedDeliveryIndex));
      }
      setIsDeliveryInitialized(true);
      return;
    }
    if (deliveryParam) {
      if (!selectedDeliveryIndex) {
        setDeliveryIndex("");
      }
      updateSearchParams({
        delivery: selectedDeliveryIndex || null,
      });
      setIsDeliveryInitialized(true);
      return;
    }
    if (parsedSelectedDeliveryIndex === null && selectedDeliveryIndex !== "") {
      setDeliveryIndex(deliveryList?.length > 0 ? "0" : "");
      setIsDeliveryInitialized(true);
      return;
    }
    if (!selectedDeliveryIndex && deliveryList?.length > 0) {
      setDeliveryIndex("0");
      setIsDeliveryInitialized(true);
      return;
    }
    setIsDeliveryInitialized(true);
  }, [countryList, selectedCountryIndex, deliveryParam, selectedDeliveryIndex]);

  useEffect(() => {
    if (!values?.vendor) return;
    if (isCountryInitialized && isDeliveryInitialized) {
      setIsHydrated(true);
    }
  }, [values?.vendor, isCountryInitialized, isDeliveryInitialized]);

  useEffect(() => {
    if (!modeParam) return;
    if (values?.mode) return;
    const nextMode = ["view", "update", "create"].includes(modeParam) ? modeParam : "view";
    setFieldValue("mode", nextMode);
  }, [modeParam, values?.mode]);

  useEffect(() => {
    if (!values?.vendor) return;
    const selectedCountry = countryList?.[selectedCountryIndex];
    const selectedDelivery = selectedCountry?.delivery?.[selectedDeliveryIndex];
    const nextCountryId = getCountryId(selectedCountry);
    const nextDeliveryId = getDeliveryId(selectedDelivery);

    if (values?.activeCountryId !== nextCountryId) {
      setFieldValue("activeCountryId", nextCountryId);
    }
    if (values?.activeDeliveryTypeId !== nextDeliveryId) {
      setFieldValue("activeDeliveryTypeId", nextDeliveryId);
    }
  }, [
    values?.vendor,
    countryList,
    selectedCountryIndex,
    selectedDeliveryIndex,
    values?.activeCountryId,
    values?.activeDeliveryTypeId,
  ]);

  const selectedCountryDetails = useMemo(() => {
    return countryList?.[selectedCountryIndex] as ICountryShippingRateForm;
  }, [selectedCountryIndex, countryList]);
  const selectedDeliveryDetails = useMemo(() => {
    return selectedCountryDetails?.delivery?.[selectedDeliveryIndex] as
      | ICourierDeliveryRateForm
      | undefined;
  }, [selectedCountryDetails?.delivery, selectedDeliveryIndex]);
  const hasNewCountry = useMemo(
    () => values?.country?.some((country) => country?.isNew),
    [values?.country]
  );
  const hasNewDelivery = useMemo(
    () => selectedCountryDetails?.delivery?.some((delivery) => delivery?.isNew),
    [selectedCountryDetails?.delivery]
  );

  const onCreateNewCountry = async () => {
    const newCountry = [
      ...values?.country,
      CourierRateFormik?.countryShippingValues({
        isNew: true,
      }),
    ];

    await setFieldValue("country", newCountry);
    const nextIndex = String(newCountry.length - 1);
    await setCountryIndex(nextIndex);
    await setDeliveryIndex("");
    await setFieldValue("mode", "create");
  };

  const onDeleteCountry = async (index: number) => {
    const tempValues = [...values?.country];
    tempValues.splice(index, 1);
    await setFieldValue("country", tempValues);

    if (selectedCountryIndex == String(index)) {
      const nextIndex = tempValues.length > 0 ? String(Math.max(0, index - 1)) : "";
      await setCountryIndex(nextIndex);
      if (nextIndex !== "") {
        const nextCountry = tempValues[Number(nextIndex)];
        await setFieldValue("mode", nextCountry?.isNew ? "create" : "view");
        if (nextCountry?.delivery?.length > 0 && !nextCountry?.isNew) {
          await setDeliveryIndex("0");
        } else {
          await setDeliveryIndex("");
        }
      } else {
        await setDeliveryIndex("");
      }
    }
  };

  const selectableSourceCountry = () => {
    const countries = getCountryOptions();
    const selectedCountry = values?.country?.[selectedCountryIndex] as ICountryShippingRateForm;
    return countries?.filter((e) => e?.value !== selectedCountry?.destinationCountry);
  };

  const selectableCountry = () => {
    const countries = getCountryOptions();
    return countries?.filter((e) => {
      const selectedCountry = values?.country?.[selectedCountryIndex] as ICountryShippingRateForm;
      if (selectedCountry?.destinationCountry == e?.value) {
        return true;
      }
      if (e?.value === selectedCountry?.sourceCountry) {
        return false;
      }
      return !values?.country?.some((value) => {
        return value?.destinationCountry === e?.value;
      });
    });
  };
  const RemoveIcon = getIconsHandler(AppIconType.DELETE);
  const TransferIcon = getIconsHandler(AppIconType.TRANSFER);

  return (
    <div className={"flex flex-col gap-5 "}>
      {!isVendor && showVendorInput && (
        <div className={"grid grid-cols-3 gap-5 items-start"}>
          <MyInput
            label={"Vendor"}
            placeholder={"Select vendor"}
            inputType={"select"}
            name={"vendor"}
            isRequired
            disabled={isEditMode}
            options={getVendorOptions(sortedVendors, VendorUserTypeEnum.INTERNATIONAL_CARGO_VENDOR)}
            allowClear={false}
          />
        </div>
      )}
      {!isVendor && !showVendorInput && (
        <div className={"grid grid-cols-3 gap-5 items-start"}>
          <ReadOnlyField
            label="Vendor"
            value={
              sortedVendors?.find((vendor) => vendor?._id === values?.vendor)?.legalName ||
              sortedVendors?.find((vendor) => vendor?._id === values?.vendor)?.name ||
              "-"
            }
          />
        </div>
      )}
      {values?.vendor && (
        <div className={""}>
          <MyTab
            activeTab={String(selectedCountryIndex)}
            setActiveTab={async (active) => {
              if (isEditMode) return;
              if (active === "add-country") {
                await onCreateNewCountry();
                return;
              }
              await setCountryIndex(active);
              const nextCountry = countryList?.[Number(active)];
              await setFieldValue("mode", nextCountry?.isNew ? "create" : "view");
              updateSearchParams({
                delivery: null,
              });
              if (nextCountry?.delivery?.length > 0 && !nextCountry?.isNew) {
                await setDeliveryIndex("0");
              } else {
                await setDeliveryIndex("");
              }
            }}
            tabs={
              countryList?.length
                ? countryList?.map((e, key) => {
                    const deliveryAlerts = (e?.delivery || [])
                      .map((delivery) => getCourierRateValidityState(delivery))
                      .filter((state) => !!state.key);
                    const hasValidityAlert =
                      deliveryAlerts.length > 0 && String(key) !== String(selectedCountryIndex);

                    return {
                      label: (
                        <div className={"flex items-center gap-2"}>
                          {e?.destinationCountry && e?.sourceCountry ? (
                            <div className={"flex items-center gap-2"}>
                              <span>{capitalizeFirstLetter(e?.sourceCountry)?.toUpperCase()}</span>
                              <span>to</span>
                              <span>
                                {capitalizeFirstLetter(e?.destinationCountry)?.toUpperCase()}
                              </span>
                            </div>
                          ) : (
                            <span>{`New ${key + 1}`}</span>
                          )}

                          {hasValidityAlert && <Badge color="#dd994c" dot />}

                          {e?.isNew && (
                            <div
                              onClick={async (e) => {
                                e?.stopPropagation();
                                if (isEditMode) return;
                                await onDeleteCountry(key);
                              }}
                              className={"p-1 bg-gray-50 hover:bg-gray-100 rounded-sm"}
                            >
                              <RemoveIcon className={"text-gray-500"} />
                            </div>
                          )}
                        </div>
                      ),
                      key: String(key),
                    };
                  })
                : canCreate
                  ? [
                      {
                        label: (
                          <div className="flex items-center">
                            <MyButton
                              size="middle"
                              name="Country"
                              variant="outlined"
                              iconType={AppIconType.ADD}
                            />
                          </div>
                        ),
                        key: "add-country",
                      },
                    ]
                  : []
            }
            tabBarExtraContent={
              countryList?.length > 0 &&
              canCreate && (
                <div className={"pb-1"}>
                  <MyButton
                    onClick={() => onCreateNewCountry()}
                    size={"middle"}
                    name={"Country"}
                    variant={"outlined"}
                    iconType={AppIconType.ADD}
                    disabled={isEditMode || hasNewCountry}
                  />
                </div>
              )
            }
          />

          {selectedCountryIndex !== "" && (
            <div className={"flex flex-col gap-5 "}>
              {selectedCountryDetails?.isNew && (
                <div className={"grid grid-cols-[auto_10px_auto] items-center gap-10"}>
                  <MyInput
                    isRequired
                    name={`country.${selectedCountryIndex}.sourceCountry`}
                    inputType={"select"}
                    placeholder={"Select destination"}
                    label={"Source country"}
                    options={selectableSourceCountry()}
                  />
                  <TransferIcon className={"text-[18px]"} />
                  <MyInput
                    isRequired
                    name={`country.${selectedCountryIndex}.destinationCountry`}
                    inputType={"select"}
                    placeholder={"Select country"}
                    label={"Destination country"}
                    options={selectableCountry()}
                  />
                </div>
              )}
              <div className={"grid grid-cols-[300px_auto] items-start gap-10"}>
                <div>
                  <DeliveryTypeComponent
                    allowCreate={canCreate && !hasNewDelivery}
                    allowManage={canManage}
                    delivery={selectedCountryDetails?.delivery}
                    selectDeliveryType={(index, isNew) => {
                      setDeliveryIndex(index);
                      setFieldValue("mode", isNew ? "create" : "view");
                    }}
                    selectedDeliveryType={selectedDeliveryIndex}
                    countryIndex={selectedCountryIndex}
                  />
                </div>

                {selectedDeliveryIndex !== "" && selectedDeliveryDetails && (
                  <div className="flex flex-col gap-4">
                    {isViewMode ? (
                      <CourierRateViewDetails
                        countryIndex={selectedCountryIndex}
                        deliveryTypeIndex={selectedDeliveryIndex}
                      />
                    ) : (
                      <CourierRateInputForm
                        viewOnly={viewOnly}
                        countryIndex={selectedCountryIndex}
                        deliveryTypeIndex={selectedDeliveryIndex}
                      />
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default EditCourierRateForm;
