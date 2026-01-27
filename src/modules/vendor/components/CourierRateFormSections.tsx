import React, { useContext, useEffect, useMemo, useState } from "react";
import { FieldArray, useFormikContext } from "formik";
import { MyButton, MyFormSubmitButton, MyInput, MyVirtualizeTable, ViewFile } from "components";
import { OptionContext } from "context";
import { CourierRateFormik } from "../helpers";
import { ICountryShippingRateForm, ICourierDeliveryRateForm, ICourierRateForm } from "../interface";
import {
  AppIconType,
  CourierRateType,
  ICourierRateCharge,
  IRestrictedGroup,
  IRestrictedItem,
} from "interfaces";
import { ApiUrl } from "constant";
import { Api } from "services";
import { getDeliveryTypeOptions, getRestrictedGroupOptions } from "utils";
import { RestrictedItemsDrawer } from "../../order/components";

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

type RestrictedItemsResponse = {
  docs?: IRestrictedItem[];
  data?: IRestrictedItem[];
  items?: IRestrictedItem[];
  restrictedItems?: IRestrictedItem[];
  group?: IRestrictedGroup;
  restrictedGroup?: IRestrictedGroup;
  groupDetails?: IRestrictedGroup;
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const getRestrictedItems = (payload: unknown): IRestrictedItem[] => {
  if (Array.isArray(payload)) {
    return payload as IRestrictedItem[];
  }
  if (!isRecord(payload)) return [];
  const typed = payload as RestrictedItemsResponse;
  const list = typed.docs ?? typed.data ?? typed.items ?? typed.restrictedItems ?? [];
  return Array.isArray(list) ? (list as IRestrictedItem[]) : [];
};

const getRestrictedGroupMeta = (payload: unknown): IRestrictedGroup | undefined => {
  if (!isRecord(payload)) return undefined;
  const typed = payload as RestrictedItemsResponse;
  const group = typed.group ?? typed.restrictedGroup ?? typed.groupDetails;
  return (group as IRestrictedGroup | undefined) ?? undefined;
};

const normalizeRestrictedItemsResponse = (
  groupId: string,
  groupMeta: IRestrictedGroup | undefined,
  data: unknown
): RestrictedGroupSummary => {
  const rawItems = getRestrictedItems(data);
  const group = getRestrictedGroupMeta(data) ?? groupMeta;
  return {
    groupId,
    groupName: group?.name || groupMeta?.name || "Restricted Items",
    groupDescription: group?.description || groupMeta?.description,
    items: rawItems,
  };
};

type RestrictedItemsDrawerTriggerProps = {
  groupIds?: string[];
  groupObject?: Record<string, IRestrictedGroup>;
  disabled?: boolean;
};

const RestrictedItemsDrawerTrigger = ({
  groupIds = [],
  groupObject,
  disabled,
}: RestrictedItemsDrawerTriggerProps) => {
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

type InputFormComponentProps = {
  countryIndex: string;
  deliveryTypeIndex: string;
  viewOnly?: boolean;
};

const InputFormComponent = ({
  countryIndex,
  deliveryTypeIndex,
  viewOnly,
}: InputFormComponentProps) => {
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
    return deliveryTypeOptions?.filter((option) => {
      const countryDetails = values?.country?.[countryIndex] as ICountryShippingRateForm;
      const currentDeliveryType = selectedDeliveryDetail.deliveryType;
      const currentCarrierId = selectedDeliveryDetail.carrierId;

      if (currentDeliveryType == option?.value) return true;
      if (!currentCarrierId) return true;

      return !countryDetails?.delivery?.some((value) => {
        return value?.deliveryType === option?.value && value?.carrierId === currentCarrierId;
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
              disabled={viewOnly}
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

type RateTableProps = {
  parentFieldName: string;
  viewOnly?: boolean;
  rateSlab: ICourierRateCharge[];
  insert: (index: number, value: ICourierRateCharge) => void;
  remove: (index: number) => void;
};

const RateTable = ({ parentFieldName, viewOnly, rateSlab, insert, remove }: RateTableProps) => {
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

type CourierRateViewDetailsProps = {
  countryIndex: string;
  deliveryTypeIndex: string;
};

const CourierRateViewDetails = ({
  countryIndex,
  deliveryTypeIndex,
}: CourierRateViewDetailsProps) => {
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

export { CourierRateViewDetails, InputFormComponent };
