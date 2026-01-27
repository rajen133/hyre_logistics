import React, { useContext, useEffect, useMemo, useState } from "react";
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
  IRestrictedGroup,
  IRestrictedItem,
  IVendor,
  VendorUserTypeEnum,
} from "interfaces";
import * as yup from "yup";
import { useAuthorization } from "hooks";
import { Api } from "services";
import { ApiUrl } from "constant";
import { RestrictedItemsDrawer } from "modules/order/components";

const sortVendorsByName = (vendors: IVendor[] = []) => {
  return [...vendors].sort((a, b) => {
    const aName = (a?.legalName || a?.name || "").toString();
    const bName = (b?.legalName || b?.name || "").toString();
    return aName.localeCompare(bName, undefined, { sensitivity: "base" });
  });
};

function EditCourierRateForm({
  forceView,
  showEditCta,
  onEdit,
}: {
  forceView?: boolean;
  showEditCta?: boolean;
  onEdit?: () => void;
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
  const isViewMode = Boolean(forceView);
  const canCreate = !isVendor;
  const [isCountryInitialized, setIsCountryInitialized] = useState(false);
  const [isDeliveryInitialized, setIsDeliveryInitialized] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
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
      await getListHandler({ vendor: values?.vendor });
    })();
  }, [values?.vendor]);
  useEffect(() => {
    if (restrictedGroups?.length) return;
    fetchRestrictedGroupOptions();
  }, [restrictedGroups?.length, fetchRestrictedGroupOptions]);
  useEffect(() => {
    if (isVendor) return;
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
    });
  }, [vendorParam, vendors, viewOnly]);
  useEffect(() => {
    (async () => {
      if (!values?.vendor || isLoading || !lists || lists?.docs?.length < 1) {
        await setFieldValue("country", []);
        await setDeliveryIndex("");
        await setCountryIndex("");
        return;
      }
      if (values?.country?.some((country) => country?.isNew)) {
        return;
      }
      const courierRateCountry = mapCourierRatesToPayload(lists?.docs);
      await setFieldValue("country", courierRateCountry);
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
      return;
    }
    const deliveryList = countryList?.[parsedCountryIndex]?.delivery || [];
    const parsedDeliveryIndex = resolveDeliveryIndex(deliveryParam, deliveryList || []);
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
    const nextMode = ["view", "edit", "create"].includes(modeParam) ? modeParam : "view";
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
    let tempValues = [...values?.country];
    tempValues.splice(index, 1);
    await setFieldValue("country", tempValues);

    if (selectedCountryIndex == String(index)) {
      await setCountryIndex("");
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
      {!isVendor && (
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
          <MyTab
            activeTab={String(selectedCountryIndex)}
            setActiveTab={async (active) => {
              await setCountryIndex(active);
              await setDeliveryIndex("");
              const nextCountry = countryList?.[Number(active)];
              await setFieldValue("mode", nextCountry?.isNew ? "create" : "view");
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
              canCreate && (
                <div className={"pb-1"}>
                  <MyButton
                    onClick={() => onCreateNewCountry()}
                    size={"middle"}
                    name={"Country"}
                    variant={"outlined"}
                    iconType={AppIconType.ADD}
                  />
                </div>
              )
            }
          />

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
                    allowCreate={canCreate}
                    allowManage={!isVendor}
                    delivery={selectedCountryDetails?.delivery}
                    selectDeliveryType={(index, isNew) => {
                      setDeliveryIndex(index);
                      setFieldValue("mode", isNew ? "create" : "view");
                    }}
                    selectedDeliveryType={selectedDeliveryIndex}
                    countryIndex={selectedCountryIndex}
                  />
                </div>

                {selectedDeliveryIndex && (
                  <div className="flex flex-col gap-4">
                    {showEditCta && !isVendor && (
                      <div className="flex justify-end">
                        <MyButton name="Edit Rate" onClick={onEdit} />
                      </div>
                    )}
                    {isViewMode ? (
                      <CourierRateViewDetails
                        countryIndex={selectedCountryIndex}
                        deliveryTypeIndex={selectedDeliveryIndex}
                      />
                    ) : (
                      <InputFormComponent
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

const InputFormComponent = ({
  countryIndex,
  deliveryTypeIndex,
  viewOnly,
}: {
  countryIndex: string;
  deliveryTypeIndex: string;
  viewOnly?: boolean;
}) => {
  const { values, dirty } = useFormikContext<ICourierRateForm>();
  const {
    options: { deliveryTypes, carriers, restrictedGroups },
    optionObject: { restrictedGroupObject },
  } = useContext(OptionContext);
  const selectedCountryDetail = useMemo(() => {
    return values?.country?.[countryIndex] as ICountryShippingRateForm;
  }, [values?.country, countryIndex]);

  const selectedDeliveryDetail = useMemo(() => {
    return selectedCountryDetail?.delivery?.[deliveryTypeIndex] as ICourierDeliveryRateForm;
  }, [selectedCountryDetail, deliveryTypeIndex]);

  const selectableDeliveryType = () => {
    const deliveryTypeOptions = getDeliveryTypeOptions(deliveryTypes);
    return deliveryTypeOptions?.filter((e) => {
      const countryDetails = values?.country?.[countryIndex] as ICountryShippingRateForm;

      const currentDeliveryType = selectedDeliveryDetail.deliveryType;
      const currentCarrierId = selectedDeliveryDetail.carrierId;

      if (currentDeliveryType == e?.value) return true;
      if (!currentCarrierId) return true;

      return !countryDetails?.delivery?.some((value) => {
        return value?.deliveryType === e?.value && value?.carrierId === currentCarrierId;
      });
    });
  };
  const formIndexName = `country.${countryIndex}.delivery.${deliveryTypeIndex}`;
  const carrierOptions = useMemo(() => {
    return carriers?.map((carrier) => {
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
    });
  }, [carriers]);
  const restrictedGroupOptions = useMemo(
    () => getRestrictedGroupOptions(restrictedGroups),
    [restrictedGroups]
  );
  const restrictedGroupIds =
    (selectedDeliveryDetail?.restrictedGroupIds || [])?.filter(Boolean) || [];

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
            Etd. Delivery Time (Bussiness days)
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
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-sm">Restricted Groups</span>
            <RestrictedItemsDrawerTrigger
              groupIds={restrictedGroupIds}
              groupObject={restrictedGroupObject}
            />
          </div>
          <MyInput
            inputType="select"
            name={`${formIndexName}.restrictedGroupIds`}
            disabled={viewOnly}
            options={restrictedGroupOptions}
            placeholder="Select restricted groups"
          />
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

      {!viewOnly && (
        <div className="sticky bottom-0 z-10 bg-white">
          <MyFormSubmitButton disabled={!dirty} />
        </div>
      )}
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
  viewOnly,
  allowCreate,
  allowManage,
}: {
  delivery: ICourierDeliveryRateForm[];
  selectDeliveryType: (index: string, isNew?: boolean) => void;
  selectedDeliveryType: string;
  countryIndex: string;
  viewOnly?: boolean;
  allowCreate?: boolean;
  allowManage?: boolean;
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
    await setFieldValue("selectedDeliveryIndex", String(deliveryType.length - 1));
    await setFieldValue("mode", "create");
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
              onClick={() => selectDeliveryType(String(key), e?.isNew)}
            >
              {e?.deliveryType ? deliveryTypeObject?.[e?.deliveryType]?.name : `New ${key + 1}`}
              {e?.isNew && allowManage ? (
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
                allowManage && (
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
        {allowCreate && (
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

const ReadOnlyField = ({ label, value }: { label: string; value?: string | number }) => {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-sm font-sans mb-1">{label}</span>
      <div className="px-3 py-2 rounded-md border bg-gray-50 text-gray-800">{value ?? "-"}</div>
    </div>
  );
};

type RestrictedGroupSummary = {
  groupId?: string;
  groupName: string;
  groupDescription?: string;
  items: IRestrictedItem[];
};

const normalizeRestrictedItemsResponse = (
  groupId: string,
  groupMeta: IRestrictedGroup | undefined,
  data: any
): RestrictedGroupSummary => {
  const rawItems = Array.isArray(data)
    ? data
    : data?.docs || data?.data || data?.items || data?.restrictedItems || [];
  const group = data?.group || data?.restrictedGroup || data?.groupDetails || groupMeta;
  return {
    groupId,
    groupName: group?.name || groupMeta?.name || "Restricted Items",
    groupDescription: group?.description || groupMeta?.description,
    items: Array.isArray(rawItems) ? rawItems : [],
  };
};

const RestrictedItemsDrawerTrigger = ({
  groupIds = [],
  groupObject,
  disabled,
}: {
  groupIds?: string[];
  groupObject?: Record<string, IRestrictedGroup>;
  disabled?: boolean;
}) => {
  const { getApi } = Api();
  const [open, setOpen] = useState(false);
  const [restrictedGroups, setRestrictedGroups] = useState<RestrictedGroupSummary[]>([]);
  const groupIdsKey = useMemo(() => (groupIds || []).filter(Boolean).join("|"), [groupIds]);
  const hasGroups = groupIds?.length > 0;

  useEffect(() => {
    if (!open) return;
    const safeGroupIds = (groupIds || []).filter(Boolean);
    if (!safeGroupIds.length) {
      setRestrictedGroups([]);
      return;
    }
    let isActive = true;
    const fetchItems = async () => {
      const results = await Promise.all(
        safeGroupIds.map(async (groupId) => {
          try {
            const res = await getApi(ApiUrl.restrictedGroup.get_items(groupId));
            const data = res?.data ?? res;
            return normalizeRestrictedItemsResponse(groupId, groupObject?.[groupId], data);
          } catch (err) {
            return normalizeRestrictedItemsResponse(groupId, groupObject?.[groupId], []);
          }
        })
      );
      if (isActive) {
        setRestrictedGroups(results.filter(Boolean));
      }
    };
    fetchItems();
    return () => {
      isActive = false;
    };
  }, [open, groupIdsKey]);

  return (
    <>
      <MyButton
        size="small"
        variant="outlined"
        title="View restricted items"
        iconType={AppIconType.INFO}
        disabled={!hasGroups || disabled}
        onClick={() => setOpen(true)}
      />
      <RestrictedItemsDrawer
        open={open}
        onClose={() => setOpen(false)}
        restrictedGroups={restrictedGroups}
      />
    </>
  );
};

const CourierRateViewDetails = ({
  countryIndex,
  deliveryTypeIndex,
}: {
  countryIndex: string;
  deliveryTypeIndex: string;
}) => {
  const { values } = useFormikContext<ICourierRateForm>();
  const {
    options: { carriers },
    optionObject: { deliveryTypeObject, restrictedGroupObject },
  } = useContext(OptionContext);
  const selectedCountryDetail = useMemo(() => {
    return values?.country?.[countryIndex] as ICountryShippingRateForm;
  }, [values?.country, countryIndex]);
  const selectedDeliveryDetail = useMemo(() => {
    return selectedCountryDetail?.delivery?.[deliveryTypeIndex] as ICourierDeliveryRateForm;
  }, [selectedCountryDetail, deliveryTypeIndex]);
  const carrierName = useMemo(() => {
    return carriers?.find((carrier) => carrier?._id === selectedDeliveryDetail?.carrierId)?.name;
  }, [carriers, selectedDeliveryDetail?.carrierId]);
  const deliveryTypeName = deliveryTypeObject?.[selectedDeliveryDetail?.deliveryType]?.name || "-";
  const rateSlab = selectedDeliveryDetail?.rateSlab || [];
  const restrictedGroupNames = useMemo(() => {
    const ids = selectedDeliveryDetail?.restrictedGroupIds || [];
    if (!ids?.length) return "-";
    return ids
      .map((groupId) => restrictedGroupObject?.[groupId]?.name || groupId)
      .filter(Boolean)
      .join(", ");
  }, [restrictedGroupObject, selectedDeliveryDetail?.restrictedGroupIds]);
  const restrictedGroupIds =
    (selectedDeliveryDetail?.restrictedGroupIds || [])?.filter(Boolean) || [];

  return (
    <div className="flex flex-col gap-8 h-full overflow-scroll">
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <ReadOnlyField label="Delivery type" value={deliveryTypeName} />
        <ReadOnlyField label="Carrier" value={carrierName || "-"} />
        <ReadOnlyField label="Handling Charge" value={selectedDeliveryDetail?.baseCharge ?? "-"} />
        <ReadOnlyField
          label="Base commission charge"
          value={selectedDeliveryDetail?.baseChargeCommission ?? "-"}
        />
        <ReadOnlyField
          label="Estimated Delivery Time (days)"
          value={
            selectedDeliveryDetail?.estimatedDeliveryTimeMin !== undefined ||
            selectedDeliveryDetail?.estimatedDeliveryTimeMax !== undefined
              ? `${selectedDeliveryDetail?.estimatedDeliveryTimeMin ?? "-"} - ${
                  selectedDeliveryDetail?.estimatedDeliveryTimeMax ?? "-"
                }`
              : "-"
          }
        />
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <span className="text-sm font-sans mb-1">Restricted Groups</span>
            <RestrictedItemsDrawerTrigger
              groupIds={restrictedGroupIds}
              groupObject={restrictedGroupObject}
            />
          </div>
          <div className="px-3 py-2 rounded-md border bg-gray-50 text-gray-800">
            {restrictedGroupNames}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 h-full overflow-scroll hide-scrollbar">
        <span className="text-[1rem] font-bold">Rate Slab</span>
        <div className="h-[40vh] overflow-scroll">
          <MyVirtualizeTable
            data={rateSlab}
            headers={[
              "S.N",
              "Min. KG.",
              "Max. KG.",
              "Charge (Rs.)",
              "Commission (Rs.)",
              "Rate Type",
              "Handling Free?",
            ]}
            tableRows={(index) => {
              const row = rateSlab?.[index];
              return (
                <>
                  <td className={"p-2"}>{index + 1}.</td>
                  <td className={"p-2"}>{row?.minKG ?? "-"}</td>
                  <td className={"p-2"}>{row?.maxKG ?? "-"}</td>
                  <td className={"p-2"}>{row?.charge ?? "-"}</td>
                  <td className={"p-2"}>{row?.commission ?? "-"}</td>
                  <td className={"p-2"}>
                    {row?.rateType === CourierRateType.PER_KG ? "Per. KG." : "Flat"}
                  </td>
                  <td className={"p-2"}>{row?.freeHandlingCharge ? "Yes" : "No"}</td>
                </>
              );
            }}
          />
        </div>
      </div>
    </div>
  );
};
