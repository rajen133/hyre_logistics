import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { FieldArray, Form, Formik, useFormikContext } from "formik";
import { useSearchParams } from "react-router-dom";
import {
  MyButton,
  MyFormSubmitButton,
  MyInput,
  MyModal,
  MyMoreOption,
  MyTab,
  MyVirtualizeTable,
  ViewFile,
} from "components";
import { ICountryShippingRateForm, ICourierDeliveryRateForm, ICourierRateForm } from "../interface";
import { OptionContext } from "context";
import {
  capitalizeFirstLetter,
  getCountryOptions,
  getDeliveryTypeOptions,
  getIconsHandler,
  getRestrictedGroupOptions,
  getVendorOptions,
} from "utils";
import { CourierRateContext } from "../context";
import { CourierRateFormik, mapCourierRatesToPayload } from "../helpers";
import {
  AppIconType,
  CourierRateType,
  ICourierRateCharge,
  IVendor,
  VendorUserTypeEnum,
} from "interfaces";
import * as yup from "yup";
import { useAuthorization } from "hooks";

const sortVendorsByName = (vendors: IVendor[] = []) => {
  return [...vendors].sort((a, b) => {
    const aName = (a?.legalName || a?.name || "").toString();
    const bName = (b?.legalName || b?.name || "").toString();
    return aName.localeCompare(bName, undefined, { sensitivity: "base" });
  });
};

function EditCourierRateForm() {
  const { values, setFieldValue } = useFormikContext<ICourierRateForm>();
  const { isVendor } = useAuthorization();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCountryIndex = values?.selectedCountryIndex;
  const selectedDeliveryIndex = values?.selectedDeliveryIndex;
  const modeParam = searchParams.get("mode");
  // Use a query param instead of a new route to stay within the existing list/detail URL pattern.
  const mode = modeParam === "create" ? "create" : "edit";
  const isCreateMode = mode === "create";

  const setDeliveryIndex = async (index: string) => {
    await setFieldValue("selectedDeliveryIndex", index);
  };
  const setCountryIndex = async (index: string) => {
    await setFieldValue("selectedCountryIndex", index);
  };

  const {
    options: { vendors, deliveryTypes, restrictedGroups },
    handlers: { getRestrictedGroupOptions: fetchRestrictedGroupOptions },
  } = useContext(OptionContext);
  const { getListHandler, lists, isLoading } = useContext(CourierRateContext);
  const viewOnly = isVendor;
  const [isCountryInitialized, setIsCountryInitialized] = useState(false);
  const [isDeliveryInitialized, setIsDeliveryInitialized] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const [showCreateConfirm, setShowCreateConfirm] = useState(false);
  const previousVendorRef = useRef(values?.vendor);
  const vendorParam = searchParams.get("vendor") || "";
  const countryParam = searchParams.get("country") || "";
  const deliveryParam = searchParams.get("delivery") || "";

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

  useEffect(() => {
    (async () => {
      await fetchRestrictedGroupOptions();
      if (!values?.vendor) return;
      await getListHandler({ vendor: values?.vendor });
    })();
  }, [values?.vendor]);
  useEffect(() => {
    if (viewOnly) return;
    if (!vendorParam) return;
    if (!vendors || vendors.length === 0) return;
    const vendorExists = vendors?.some((vendor) => vendor?._id === vendorParam);
    if (vendorExists) {
      if (values?.vendor !== vendorParam) {
        setFieldValue("vendor", vendorParam);
      }
      return;
    }
    if (values?.vendor) {
      setFieldValue("vendor", "");
    }
    setCountryIndex("");
    setDeliveryIndex("");
    updateSearchParams({
      vendor: null,
      country: null,
      delivery: null,
      mode: null,
    });
  }, [vendorParam, vendors, viewOnly]);

  useEffect(() => {
    if (!values?.vendor) return;
    if (previousVendorRef.current && previousVendorRef.current !== values?.vendor) {
      setCountryIndex("");
      setDeliveryIndex("");
      updateSearchParams({
        country: null,
        delivery: null,
        mode: null,
      });
    }
    previousVendorRef.current = values?.vendor;
  }, [values?.vendor]);
  useEffect(() => {
    (async () => {
      if (!values?.vendor || isLoading || !lists) {
        await setFieldValue("country", []);
        await setDeliveryIndex("");
        await setCountryIndex("");
        return;
      }
      if (lists?.docs?.length < 1) {
        if (isCreateMode) {
          const nextCountries = [CourierRateFormik.countryShippingValues({ isNew: true })];
          await setFieldValue("country", nextCountries);
          await setCountryIndex("0");
          await setDeliveryIndex("");
          setIsCountryInitialized(true);
          return;
        }
        await setFieldValue("country", []);
        await setDeliveryIndex("");
        await setCountryIndex("");
        setIsCountryInitialized(true);
        return;
      }
      const courierRateCountry = mapCourierRatesToPayload(lists?.docs);
      if (isCreateMode) {
        const nextCountries = [
          ...courierRateCountry,
          CourierRateFormik.countryShippingValues({ isNew: true }),
        ];
        await setFieldValue("country", nextCountries);
        await setCountryIndex(String(nextCountries.length - 1));
        await setDeliveryIndex("");
        setIsCountryInitialized(true);
        return;
      }

      await setFieldValue("country", courierRateCountry);
      const parsedCountryIndex = parseIndex(countryParam, courierRateCountry?.length || 0);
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
        if (courierRateCountry?.length > 0) {
          await setCountryIndex("0");
        }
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
  }, [lists, values?.vendor, isLoading, countryParam, isCreateMode]);

  useEffect(() => {
    if (!values?.vendor) return;
    if (!isHydrated) return;
    const nextCountry = selectedCountryIndex === "" ? countryParam || null : selectedCountryIndex;
    const nextDelivery =
      selectedDeliveryIndex === "" ? deliveryParam || null : selectedDeliveryIndex;
    updateSearchParams({
      vendor: values?.vendor || null,
      mode: isCreateMode ? "create" : null,
      country: isCreateMode ? null : selectedCountryIndex || null,
      delivery: isCreateMode ? null : selectedDeliveryIndex || null,
    });
  }, [values?.vendor, selectedCountryIndex, selectedDeliveryIndex, isHydrated, isCreateMode]);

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
      return;
    }
    const deliveryList = countryList?.[parsedCountryIndex]?.delivery || [];
    if (isCreateMode) {
      if (selectedDeliveryIndex && !deliveryList?.[Number(selectedDeliveryIndex)]) {
        setDeliveryIndex("");
      }
      setIsDeliveryInitialized(true);
      return;
    }
    const parsedDeliveryIndex = parseIndex(deliveryParam, deliveryList?.length || 0);
    if (parsedDeliveryIndex !== null) {
      if (!selectedDeliveryIndex) {
        setDeliveryIndex(String(parsedDeliveryIndex));
      }
      setIsDeliveryInitialized(true);
      return;
    }
    if (deliveryParam) {
      setDeliveryIndex("");
      updateSearchParams({
        delivery: null,
      });
      if (deliveryList?.length > 0) {
        setDeliveryIndex("0");
      }
      setIsDeliveryInitialized(true);
      return;
    }
    if (!selectedDeliveryIndex && deliveryList?.length > 0) {
      setDeliveryIndex("0");
      setIsDeliveryInitialized(true);
      return;
    }
    setIsDeliveryInitialized(true);
  }, [countryList, selectedCountryIndex, deliveryParam, selectedDeliveryIndex, isCreateMode]);

  useEffect(() => {
    if (!values?.vendor) return;
    if (isCountryInitialized && isDeliveryInitialized) {
      setIsHydrated(true);
    }
  }, [values?.vendor, isCountryInitialized, isDeliveryInitialized]);

  const selectedCountryDetails = useMemo(() => {
    const parsedCountryIndex = parseIndex(selectedCountryIndex || "", countryList?.length || 0);
    if (parsedCountryIndex === null) return undefined;
    return countryList?.[parsedCountryIndex] as ICountryShippingRateForm;
  }, [selectedCountryIndex, countryList]);

  const normalizeCountriesForCompare = (countries: ICountryShippingRateForm[] = []) => {
    return countries.map((country) => ({
      destinationCountry: country?.destinationCountry,
      sourceCountry: country?.sourceCountry,
      delivery: (country?.delivery || []).map((delivery) => ({
        _id: delivery?._id,
        deliveryType: delivery?.deliveryType,
        carrierId: delivery?.carrierId,
        baseCharge: delivery?.baseCharge,
        baseChargeCommission: delivery?.baseChargeCommission,
        estimatedDeliveryTimeMin: delivery?.estimatedDeliveryTimeMin,
        estimatedDeliveryTimeMax: delivery?.estimatedDeliveryTimeMax,
        benefits: delivery?.benefits || [],
        rateSlab: (delivery?.rateSlab || []).map((slab) => ({
          _id: slab?._id,
          minKG: slab?.minKG,
          maxKG: slab?.maxKG,
          rateType: slab?.rateType,
          charge: slab?.charge,
          commission: slab?.commission,
          freeHandlingCharge: slab?.freeHandlingCharge,
        })),
      })),
    }));
  };

  const serverCountries = useMemo(() => {
    if (!lists?.docs?.length) return [];
    return mapCourierRatesToPayload(lists?.docs);
  }, [lists]);

  const hasUnsavedChanges = useMemo(() => {
    if (!isHydrated || !values?.vendor) return false;
    const normalizedCurrent = normalizeCountriesForCompare(values?.country || []);
    const normalizedServer = normalizeCountriesForCompare(serverCountries);
    return JSON.stringify(normalizedCurrent) !== JSON.stringify(normalizedServer);
  }, [isHydrated, values?.country, values?.vendor, serverCountries]);

  const getDraftCountryIndex = () => {
    return values?.country?.findIndex((country) => country?.isNew) ?? -1;
  };

  useEffect(() => {
    if (!values?.vendor) return;
    if (isCreateMode) return;
    const draftIndex = getDraftCountryIndex();
    if (draftIndex === -1) return;
    const nextCountries = (values?.country || []).filter((country) => !country?.isNew);
    setFieldValue("country", nextCountries);
    if (selectedCountryIndex === String(draftIndex)) {
      setCountryIndex(nextCountries?.length > 0 ? "0" : "");
      setDeliveryIndex("");
    }
  }, [isCreateMode, values?.vendor, values?.country, selectedCountryIndex]);

  const startCreateMode = async () => {
    if (!values?.vendor) return;
    const existingDraftIndex = getDraftCountryIndex();
    if (existingDraftIndex !== -1) {
      await setCountryIndex(String(existingDraftIndex));
      await setDeliveryIndex("");
      updateSearchParams({
        mode: "create",
        country: null,
        delivery: null,
      });
      return;
    }

    const nextCountries = [
      ...(values?.country || []),
      CourierRateFormik.countryShippingValues({ isNew: true }),
    ];
    await setFieldValue("country", nextCountries);
    await setCountryIndex(String(nextCountries.length - 1));
    await setDeliveryIndex("");
    updateSearchParams({
      mode: "create",
      country: null,
      delivery: null,
    });
  };

  const confirmCreateCountry = () => {
    setShowCreateConfirm(false);
    startCreateMode();
  };

  const availableCountryOptions = useMemo(() => {
    const options = getCountryOptions();
    return options.filter(
      (option) => !values?.country?.some((value) => value?.destinationCountry === option?.value)
    );
  }, [values?.country]);

  const canCreateCountry = !!values?.vendor && availableCountryOptions.length > 0 && !viewOnly;

  const selectedVendor = useMemo(() => {
    return sortedVendors?.find((vendor) => vendor?._id === values?.vendor);
  }, [sortedVendors, values?.vendor]);

  const deliveryTypeOptions = useMemo(() => getDeliveryTypeOptions(deliveryTypes), [deliveryTypes]);

  const selectedDeliveryLabel = useMemo(() => {
    if (isCreateMode) return "Delivery";
    const deliveryType = selectedCountryDetails?.delivery?.[selectedDeliveryIndex]?.deliveryType;
    if (!deliveryType) return "Delivery";
    return (
      deliveryTypeOptions?.find((option) => option?.value === deliveryType)?.label || "Delivery"
    );
  }, [isCreateMode, selectedCountryDetails?.delivery, selectedDeliveryIndex, deliveryTypeOptions]);

  const onCreateNewCountry = () => {
    if (!values?.vendor) return;
    if (!canCreateCountry) return;
    if (hasUnsavedChanges && !isCreateMode) {
      setShowCreateConfirm(true);
      return;
    }
    startCreateMode();
  };

  const onDeleteCountry = async (index: number) => {
    let tempValues = [...values?.country];
    tempValues.splice(index, 1);
    await setFieldValue("country", tempValues);

    if (selectedCountryIndex == String(index)) {
      await setCountryIndex("");
      await setDeliveryIndex("");
    }
    if (isCreateMode && tempValues.every((country) => !country?.isNew)) {
      updateSearchParams({
        mode: null,
      });
    }
  };

  const selectableCountry = () => {
    const countries = getCountryOptions();
    return countries?.filter((e) => {
      const selectedCountry = values?.country?.[selectedCountryIndex] as ICountryShippingRateForm;
      if (selectedCountry?.destinationCountry == e?.value) {
        return true;
      }
      return !values?.country?.some((value) => {
        // if (String(countryIndex) == String(selectedCountryIndex)) return false;
        return value?.destinationCountry === e?.value;
      });
    });
  };
  const RemoveIcon = getIconsHandler(AppIconType.DELETE);
  const TransferIcon = getIconsHandler(AppIconType.TRANSFER);
  return (
    <div className={"flex flex-col gap-5 "}>
      {!viewOnly && (
        <div className={"grid grid-cols-3 gap-5 items-start"}>
          <MyInput
            label={"Vendor"}
            placeholder={"Select vendor"}
            inputType={"select"}
            name={"vendor"}
            isRequired
            options={getVendorOptions(sortedVendors, VendorUserTypeEnum.INTERNATIONAL_CARGO_VENDOR)}
          />
        </div>
      )}
      {values?.vendor && (
        <div className={""}>
          <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600">
            <span>{selectedVendor?.legalName || selectedVendor?.name || "Vendor"}</span>
            <span>→</span>
            <span>
              {isCreateMode
                ? "New Country"
                : selectedCountryDetails?.destinationCountry
                  ? capitalizeFirstLetter(selectedCountryDetails?.destinationCountry)?.toUpperCase()
                  : "Country"}
            </span>
            {!isCreateMode && (
              <>
                <span>→</span>
                <span>{selectedDeliveryLabel}</span>
              </>
            )}
            <span>→</span>
            <span>{isCreateMode ? "Create" : "Edit"}</span>
          </div>
          {countryList?.length > 0 && (
            <MyTab
              activeTab={String(selectedCountryIndex)}
              setActiveTab={async (active) => {
                await setCountryIndex(active);
                await setDeliveryIndex("");
                const nextCountry = countryList?.[Number(active)];
                updateSearchParams({
                  mode: nextCountry?.isNew ? "create" : null,
                });
              }}
              tabs={countryList?.map((e, key) => {
                return {
                  label: (
                    <div className={"flex items-center gap-2"}>
                      {e?.destinationCountry && e?.sourceCountry ? (
                        <div className={"flex items-center gap-2"}>
                          <span>{capitalizeFirstLetter(e?.sourceCountry)?.toUpperCase()}</span>
                          <span>to</span>
                          <span>{capitalizeFirstLetter(e?.destinationCountry)?.toUpperCase()}</span>
                        </div>
                      ) : (
                        <span>{`New ${key + 1}`}</span>
                      )}

                      {e?.isNew && (
                        <div
                          onClick={async (e) => {
                            e?.stopPropagation();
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
              })}
              tabBarExtraContent={
                !viewOnly && (
                  <div className={"pb-1"}>
                    <MyButton
                      onClick={() => onCreateNewCountry()}
                      disabled={!canCreateCountry}
                      size={"middle"}
                      name={"Country"}
                      variant={"outlined"}
                      iconType={AppIconType.ADD}
                    />
                  </div>
                )
              }
            />
          )}

          {!isCreateMode && countryList?.length === 0 && (
            <div className="flex flex-col gap-2 rounded-md border border-dashed border-gray-200 p-6 text-sm text-gray-600">
              <span>No courier rates yet. Create a new country to get started.</span>
              {!viewOnly && (
                <MyButton
                  onClick={() => onCreateNewCountry()}
                  disabled={!canCreateCountry}
                  size={"middle"}
                  name={"Country"}
                  variant={"outlined"}
                  iconType={AppIconType.ADD}
                />
              )}
            </div>
          )}

          {selectedCountryIndex && (
            <div className={"flex flex-col gap-5 "}>
              {selectedCountryDetails?.isNew && (
                <div className={"grid grid-cols-[auto_10px_auto] items-center gap-10"}>
                  <MyInput
                    isRequired
                    name={`country.${selectedCountryIndex}.sourceCountry`}
                    inputType={"select"}
                    placeholder={"Select destination"}
                    label={"Source country"}
                    options={getCountryOptions()}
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
              <div className={"grid grid-cols-[250px_auto] gap-10"}>
                <div>
                  <DeliveryTypeComponent
                    viewOnly={viewOnly}
                    delivery={selectedCountryDetails?.delivery}
                    selectDeliveryType={(index) => setDeliveryIndex(index)}
                    selectedDeliveryType={selectedDeliveryIndex}
                    countryIndex={selectedCountryIndex}
                    isCreateMode={isCreateMode}
                  />
                </div>

                {selectedDeliveryIndex && (
                  <InputFormComponent
                    viewOnly={viewOnly}
                    countryIndex={selectedCountryIndex}
                    deliveryTypeIndex={selectedDeliveryIndex}
                  />
                )}
              </div>
            </div>
          )}
        </div>
      )}
      {showCreateConfirm && (
        <MyModal title={"Unsaved changes"} onCancel={() => setShowCreateConfirm(false)}>
          <div className="flex flex-col gap-4 text-sm text-gray-700">
            <p>You have unsaved changes. Creating a new country will discard them. Continue?</p>
            <div className="flex items-center justify-end gap-2">
              <MyButton
                name={"Cancel"}
                variant={"outlined"}
                onClick={() => setShowCreateConfirm(false)}
              />
              <MyButton name={"Continue"} onClick={confirmCreateCountry} />
            </div>
          </div>
        </MyModal>
      )}
    </div>
  );
}

const InputFormComponent = ({
  countryIndex,
  deliveryTypeIndex,
  viewOnly,
}: {
  countryIndex: string;
  deliveryTypeIndex: string;
  viewOnly?: boolean;
}) => {
  const { values } = useFormikContext<ICourierRateForm>();
  const {
    options: { deliveryTypes, carriers, restrictedGroups },
  } = useContext(OptionContext);
  const selectedCountryDetail = useMemo(() => {
    return values?.country?.[countryIndex] as ICountryShippingRateForm;
  }, [values?.country, countryIndex]);

  const selectedDeliveryDetail = useMemo(() => {
    return selectedCountryDetail?.delivery?.[deliveryTypeIndex] as ICourierDeliveryRateForm;
  }, [selectedCountryDetail, deliveryTypeIndex]);

  const selectableDeliveryType = () => {
    const deliveryTypeOptions = getDeliveryTypeOptions(deliveryTypes);
    if (!selectedDeliveryDetail) return deliveryTypeOptions;
    const filteredOptions = deliveryTypeOptions?.filter((e) => {
      const countryDetails = values?.country?.[countryIndex] as ICountryShippingRateForm;

      const currentDeliveryType = selectedDeliveryDetail.deliveryType;
      const currentCarrierId = selectedDeliveryDetail.carrierId;

      if (currentDeliveryType == e?.value) return true;
      if (!currentCarrierId) return true;

      return !countryDetails?.delivery?.some((value) => {
        return value?.deliveryType === e?.value && value?.carrierId === currentCarrierId;
      });
    });
    const hasSelectedDeliveryType = filteredOptions?.some(
      (option) => option?.value === selectedDeliveryDetail?.deliveryType
    );
    if (selectedDeliveryDetail?.deliveryType && !hasSelectedDeliveryType) {
      return [
        { label: "Unknown delivery type (deleted)", value: selectedDeliveryDetail?.deliveryType },
        ...(filteredOptions || []),
      ];
    }
    return filteredOptions;
  };
  const formIndexName = `country.${countryIndex}.delivery.${deliveryTypeIndex}`;
  const carrierOptions = useMemo(() => {
    const options =
      carriers?.map((carrier) => {
        const name = carrier?.name || "Unknown";
        const initial = name?.[0]?.toUpperCase() || "?";
        return {
          label: (
            <div className="flex items-center gap-2">
              {carrier?.logo ? (
                <ViewFile
                  className={"max-w-[24px] max-h-[24px] rounded-lg"}
                  name={[carrier?.logo]}
                  canPreview={false}
                />
              ) : (
                <span className="h-6 w-6 rounded-full bg-gray-100 text-xs text-gray-600 flex items-center justify-center">
                  {initial}
                </span>
              )}
              <span>{name}</span>
            </div>
          ),
          value: carrier?._id,
          title: name,
        };
      }) || [];
    const hasSelectedCarrier = options?.some(
      (option) => option?.value === selectedDeliveryDetail?.carrierId
    );
    if (selectedDeliveryDetail?.carrierId && !hasSelectedCarrier) {
      options.unshift({
        label: <>Unknown carrier (deleted)</>,
        value: selectedDeliveryDetail?.carrierId,
        title: "Unknown carrier (deleted)",
      });
    }
    return options;
  }, [carriers, selectedDeliveryDetail?.carrierId]);
  const restrictedGroupOptions = useMemo(() => {
    return getRestrictedGroupOptions(restrictedGroups);
  }, [restrictedGroups]);

  return (
    <div className="flex flex-col gap-8 h-full overflow-scroll">
      {/* Top Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {selectedDeliveryDetail?.isNew && (
          <MyInput
            inputType="select"
            options={selectableDeliveryType()}
            name={`${formIndexName}.deliveryType`}
            isRequired
            label="Delivery type"
            placeholder="Select delivery type"
          />
        )}
        <MyInput
          inputType="select"
          options={carrierOptions}
          name={`${formIndexName}.carrierId`}
          disabled={viewOnly}
          label="Carrier"
          placeholder="Select carrier"
        />
        <MyInput
          inputType="select"
          options={restrictedGroupOptions}
          name={`${formIndexName}.restrictedGroupIds`}
          disabled={viewOnly}
          label="Restricted groups"
          placeholder="Select restricted groups"
        />
        <MyInput
          inputType="number"
          disabled={viewOnly}
          name={`${formIndexName}.baseCharge`}
          label="Handling Charge"
          isRequired
          placeholder="eg: 200"
        />
        <MyInput
          inputType="number"
          disabled={viewOnly}
          name={`${formIndexName}.baseChargeCommission`}
          label="Base commission charge"
          isRequired
          placeholder="eg: 200"
        />

        <div className="flex flex-col gap-1">
          <label htmlFor="" className="text-sm font-sans mb-1">
            Estimated Delivery Time (days)
          </label>
          <div className="grid grid-cols-2 gap-4 ">
            <MyInput
              inputType="number"
              disabled={viewOnly}
              name={`${formIndexName}.estimatedDeliveryTimeMin`}
              placeholder="Min"
            />
            <MyInput
              inputType="number"
              disabled={viewOnly}
              name={`${formIndexName}.estimatedDeliveryTimeMax`}
              placeholder="Max"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 h-full overflow-scroll hide-scrollbar">
        <span className="text-[1rem] font-bold">Rate Slab</span>
        <FieldArray name={`${formIndexName}.rateSlab`}>
          {({ insert, remove }) => {
            return (
              <RateTable
                parentFieldName={formIndexName}
                rateSlab={selectedDeliveryDetail?.rateSlab}
                insert={insert}
                remove={remove}
              />
            );
          }}
        </FieldArray>
      </div>

      {!viewOnly && <MyFormSubmitButton />}
    </div>
  );
};

const RateTable = ({
  parentFieldName,
  viewOnly,
  rateSlab,
  insert,
  remove,
}: {
  parentFieldName: string;
  viewOnly?: boolean;
  rateSlab: ICourierRateCharge[];
  insert: (index: number, value: any) => void;
  remove: (index: number) => void;
}) => {
  const formIndexName = parentFieldName;
  const Headers = [
    "S.N",
    "Min. KG.",
    "Max. KG.",
    "Charge (Rs.)",
    "Commission (Rs.)",
    "Rate Type",
    "Handling Free?",
    !viewOnly && "Action",
  ];
  return useMemo(() => {
    return (
      <div className="h-[40vh] overflow-scroll">
        <MyVirtualizeTable
          data={rateSlab}
          headers={Headers}
          tableRows={(index) => {
            return (
              <>
                <td className={"p-2"}>
                  <span>{index + 1}.</span>
                </td>
                <td className={"p-2"}>
                  <MyInput
                    inputType="number"
                    disabled={viewOnly}
                    placeholder="eg: 1"
                    name={`${formIndexName}.rateSlab.${index}.minKG`}
                  />
                </td>
                <td>
                  <MyInput
                    inputType="number"
                    placeholder="eg: 2"
                    disabled={viewOnly}
                    name={`${formIndexName}.rateSlab.${index}.maxKG`}
                  />
                </td>
                <td>
                  <MyInput
                    disabled={viewOnly}
                    inputType="number"
                    placeholder="eg: 10"
                    name={`${formIndexName}.rateSlab.${index}.charge`}
                  />
                </td>
                <td>
                  <MyInput
                    inputType="number"
                    disabled={viewOnly}
                    placeholder="eg: 10"
                    name={`${formIndexName}.rateSlab.${index}.commission`}
                  />
                </td>
                <td>
                  <MyInput
                    disabled={viewOnly}
                    name={`${formIndexName}.rateSlab.${index}.rateType`}
                    inputType="select"
                    options={[
                      { label: "Flat", value: CourierRateType.FLAT },
                      {
                        label: "Per. KG.",
                        value: CourierRateType.PER_KG,
                      },
                    ]}
                  />
                </td>
                <td>
                  <div className="flex justify-center">
                    <MyInput
                      disabled={viewOnly}
                      name={`${formIndexName}.rateSlab.${index}.freeHandlingCharge`}
                      inputType="checkbox"
                    />
                  </div>
                </td>
                {!viewOnly && (
                  <td>
                    <div className="flex items-center gap-2">
                      <MyButton
                        variant="outlined"
                        onClick={() => insert(index + 1, CourierRateFormik.rateValues())}
                        iconType={AppIconType.ADD}
                      />
                      {index !== 0 && (
                        <MyButton
                          color="danger"
                          variant="outlined"
                          onClick={() => remove(index)}
                          iconType={AppIconType.DELETE}
                        />
                      )}
                    </div>
                  </td>
                )}
              </>
            );
          }}
        />
      </div>
    );
  }, [rateSlab?.length, parentFieldName]);
};

const DeliveryTypeComponent = ({
  delivery,
  selectDeliveryType,
  selectedDeliveryType,
  countryIndex,
  isCreateMode,
  viewOnly,
}: {
  delivery: ICourierDeliveryRateForm[];
  selectDeliveryType: (index: string) => void;
  selectedDeliveryType: string;
  countryIndex: string;
  isCreateMode?: boolean;
  viewOnly?: boolean;
}) => {
  const {
    options: { deliveryTypes },
    optionObject: { deliveryTypeObject },
  } = useContext(OptionContext);
  const { deleteHandler, getListHandler } = useContext(CourierRateContext);
  const AddIcon = getIconsHandler(AppIconType.ADD);
  const { values, setFieldValue } = useFormikContext<ICourierRateForm>();
  const [cloneRate, setCloneRate] = useState(undefined);
  const selectedCountry = values?.country?.[countryIndex] as ICountryShippingRateForm;
  const onAddDelivery = async () => {
    const deliveryType = [
      ...values?.country?.[countryIndex]?.delivery,
      CourierRateFormik.courierRateValues({
        isNew: true,
        benefits: [],
      }),
    ];
    await setFieldValue(`country.${countryIndex}.delivery`, deliveryType);
  };
  const DeleteIcon = getIconsHandler(AppIconType.DELETE);
  const onDeleteCountry = async (index: number) => {
    let tempValues = [...values?.country?.[countryIndex]?.delivery];
    tempValues.splice(index, 1);
    await setFieldValue(`country.${countryIndex}.delivery`, tempValues);

    if (selectedDeliveryType == String(index)) {
      await setFieldValue("selectedDeliveryIndex", "");
    }
  };
  return (
    <div className={"flex flex-col gap-2 bg-white rounded-md overflow-hidden"}>
      <div className={"text-sm border-b p-2 bg-black text-white"}>Delivery Type</div>
      <div className={"flex flex-col gap-2 px-2"}>
        {delivery?.map((e, key) => {
          const isSelected = String(key) == selectedDeliveryType;
          return (
            <div
              className={` flex items-center justify-between  cursor-pointer  ${
                isSelected ? "text-blue-500" : ""
              }`}
              key={key}
              onClick={() => selectDeliveryType(String(key))}
            >
              {e?.deliveryType ? deliveryTypeObject?.[e?.deliveryType]?.name : `New ${key + 1}`}
              {e?.isNew ? (
                <div
                  onClick={async (e) => {
                    e?.stopPropagation();
                    await onDeleteCountry(key);
                  }}
                  className={"p-1 bg-gray-50 hover:bg-gray-100 rounded-sm"}
                >
                  <DeleteIcon className={"text-gray-500"} />
                </div>
              ) : (
                !viewOnly &&
                !isCreateMode && (
                  <MyMoreOption
                    items={[
                      {
                        label: "Clone",
                        onClick: () => {
                          setCloneRate(e?._id);
                        },
                      },
                      {
                        label: "Delete",
                        color: "red",
                        onClick: async () => {
                          await deleteHandler(e?._id, {
                            onSuccess: async () => {
                              await getListHandler({ vendor: values?.vendor });
                            },
                          });
                        },
                      },
                    ]}
                  />
                )
              )}
            </div>
          );
        })}
        {!viewOnly && (
          <div
            className={`flex items-center gap-2 pb-2 border-b cursor-pointer text-sm `}
            onClick={() => onAddDelivery()}
          >
            <AddIcon /> <span>New</span>
          </div>
        )}
        {cloneRate && (
          <CloneRateSlapModal
            destinationCountry={selectedCountry?.destinationCountry}
            sourceCountry={selectedCountry?.sourceCountry}
            deliveryType={selectedCountry?.delivery?.[selectedDeliveryType]?.deliveryType}
            rateSlab={cloneRate}
            vendor={values?.vendor}
            closeHandler={() => setCloneRate(undefined)}
          />
        )}
      </div>
    </div>
  );
};

const CloneRateSlapModal = ({
  rateSlab,
  vendor,
  closeHandler,
  destinationCountry,
  sourceCountry,
  deliveryType,
}: {
  rateSlab: string;
  vendor: string;
  closeHandler(): void;
  sourceCountry: string;
  destinationCountry: string;
  deliveryType: string;
}) => {
  const {
    options: { deliveryTypes, vendors },
  } = useContext(OptionContext);
  const sortedVendors = useMemo(() => sortVendorsByName(vendors), [vendors]);
  const { cloneRateSlapHandler, getListHandler } = useContext(CourierRateContext);
  const onSubmitHandler = async (values: any) => {
    await cloneRateSlapHandler(values, {
      onSuccess: async () => {
        await getListHandler({ vendor: values?.vendor });
      },
    });
  };
  return (
    <MyModal onCancel={closeHandler} title={"Clone Rate Slap"}>
      <Formik
        initialValues={{
          vendor: vendor,
          deliveryType: deliveryType,
          sourceCountry: sourceCountry,
          destinationCountry: destinationCountry,
          courierRateID: rateSlab,
        }}
        validationSchema={yup.object().shape({
          vendor: yup.string().required(" "),
          deliveryType: yup.string().required(" "),
          sourceCountry: yup.string().required(" "),
          destinationCountry: yup.string().required(" "),
          courierRateID: yup.string().required(" "),
        })}
        onSubmit={onSubmitHandler}
      >
        <Form className={"flex flex-col gap-2"}>
          <MyInput
            label={"Vendor"}
            name={"vendor"}
            isRequired
            inputType={"select"}
            options={getVendorOptions(sortedVendors)}
          />{" "}
          <MyInput
            label={"Source"}
            name={"sourceCountry"}
            isRequired
            inputType={"select"}
            options={getCountryOptions()}
          />{" "}
          <MyInput
            label={"Destination"}
            name={"destinationCountry"}
            isRequired
            inputType={"select"}
            options={getCountryOptions()}
          />{" "}
          <MyInput
            label={"Delivery Type"}
            name={"deliveryType"}
            isRequired
            inputType={"select"}
            options={getDeliveryTypeOptions(deliveryTypes)}
          />
          <MyFormSubmitButton />
        </Form>
      </Formik>
    </MyModal>
  );
};

export default EditCourierRateForm;
