import React, { useContext, useEffect, useMemo, useState } from "react";
import { useFormikContext } from "formik";
import { Tooltip } from "antd";
import { CourierIcon, MyConfirm, MyMoreOption, ViewFile, WarningIcon } from "components";
import { OptionContext } from "context";
import { useAppContext } from "context/AppContext";
import { CourierRateContext } from "../context";
import { CourierRateFormik } from "../helpers";
import { ICountryShippingRateForm, ICourierDeliveryRateForm, ICourierRateForm } from "../interface";
import { AppIconType, QueryNames } from "interfaces";
import { useSearchParams } from "react-router-dom";
import { getIconsHandler } from "utils";
import CloneRateSlapModal from "./CloneRateSlapModal";
import { getCourierRateValidityState } from "./courierRateFormUtils";

type DeliveryTypeComponentProps = {
  delivery?: ICourierDeliveryRateForm[];
  selectDeliveryType: (index: string, isNew?: boolean) => void;
  selectedDeliveryType: string;
  countryIndex: string;
  allowCreate?: boolean;
  allowManage?: boolean;
};

const DeliveryTypeComponent = ({
  delivery = [],
  selectDeliveryType,
  selectedDeliveryType,
  countryIndex,
  allowCreate,
  allowManage,
}: DeliveryTypeComponentProps) => {
  const {
    options: { carriers },
    optionObject: { deliveryTypeObject },
  } = useContext(OptionContext);
  const { deleteHandler, getListHandler, toggleVisibility } = useContext(CourierRateContext);
  const {
    handler: { setError },
  } = useAppContext();
  const AddIcon = getIconsHandler(AppIconType.ADD);
  const { values, setFieldValue } = useFormikContext<ICourierRateForm>();
  const [searchParams] = useSearchParams();
  const [cloneRate, setCloneRate] = useState<string | undefined>(undefined);
  const [pendingRateId, setPendingRateId] = useState<string | undefined>(undefined);
  const validityFilter = searchParams.get(QueryNames.RATE_VALIDITY) || undefined;
  const selectedCountry = values?.country?.[countryIndex] as ICountryShippingRateForm;
  const inactiveDelivery = useMemo(
    () => delivery?.filter((item) => item?.isActive === false),
    [delivery]
  );
  const [isInactiveCollapsed, setIsInactiveCollapsed] = useState(inactiveDelivery.length > 2);

  const onAddDelivery = async () => {
    const deliveryType = [
      ...(values?.country?.[countryIndex]?.delivery || []),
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
    const tempValues = [...(values?.country?.[countryIndex]?.delivery || [])];
    tempValues.splice(index, 1);
    await setFieldValue(`country.${countryIndex}.delivery`, tempValues);

    if (selectedDeliveryType == String(index)) {
      const nextIndex = tempValues.length > 0 ? String(Math.max(0, index - 1)) : "";
      await setFieldValue("selectedDeliveryIndex", nextIndex);
      if (nextIndex !== "") {
        const nextDelivery = tempValues[Number(nextIndex)];
        await setFieldValue("mode", nextDelivery?.isNew ? "create" : "view");
      } else {
        await setFieldValue("mode", "view");
      }
    }
  };

  useEffect(() => {
    if (inactiveDelivery.length === 0) {
      setIsInactiveCollapsed(false);
      return;
    }
    const selectedItem = delivery?.[Number(selectedDeliveryType)];
    if (selectedItem?.isActive === false) {
      setIsInactiveCollapsed(false);
      return;
    }
    setIsInactiveCollapsed(inactiveDelivery.length > 2);
  }, [inactiveDelivery.length, selectedDeliveryType, delivery]);

  const getDeliveryName = (item: ICourierDeliveryRateForm, index: number) =>
    item?.deliveryType ? deliveryTypeObject?.[item?.deliveryType]?.name : `New ${index + 1}`;

  const onToggleVisibility = async (item: ICourierDeliveryRateForm) => {
    if (!item?._id || pendingRateId === item?._id) return;
    setPendingRateId(item?._id);
    await toggleVisibility?.(item?._id, item?.isActive === false ? "on" : "off", {
      onSuccess: async () => {
        const nextDelivery = [...(values?.country?.[countryIndex]?.delivery || [])];
        const nextIndex = nextDelivery.findIndex((deliveryItem) => deliveryItem?._id === item?._id);
        if (nextIndex >= 0) {
          nextDelivery[nextIndex] = {
            ...nextDelivery[nextIndex],
            isActive: item?.isActive === false,
          };
          await setFieldValue(`country.${countryIndex}.delivery`, nextDelivery);
        }
        if (item?.isActive !== false) {
          setIsInactiveCollapsed(false);
        }
        await getListHandler({
          vendor: values?.vendor,
          validityStatus: validityFilter,
          forceRefresh: true,
        });
      },
      onError: async (error: any) => {
        const message =
          error?.data?.[0] || error?.message || error?.response?.data?.message || undefined;
        if (!message) {
          setError("Failed to update visibility");
        }
      },
    });
    setPendingRateId(undefined);
  };

  const renderDeliveryItem = (item: ICourierDeliveryRateForm, key: number, muted?: boolean) => {
    const isSelected = String(key) == selectedDeliveryType;
    const carrier = carriers?.find((carrierItem) => carrierItem?._id === item?.carrierId);
    const carrierName = carrier?.name;
    const isPending = pendingRateId === item?._id;
    const validityState = getCourierRateValidityState(item);

    return (
      <div
        className={`flex items-center justify-between ${
          muted ? "bg-gray-50 opacity-50 rounded-sm" : ""
        } ${allowManage === false ? "opacity-60 cursor-not-allowed" : "cursor-pointer"} ${
          isSelected ? "text-blue-500" : ""
        }`}
        key={key}
        onClick={() => {
          if (allowManage === false) return;
          selectDeliveryType(String(key), item?.isNew);
        }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="truncate">{getDeliveryName(item, key)}</span>
          {carrierName && (
            <Tooltip title={carrierName} placement="top">
              <span className="inline-flex items-center justify-center h-5 w-5 rounded-full border border-gray-200 bg-gray-50 overflow-hidden">
                {carrier?.logo ? (
                  <ViewFile
                    className="h-full w-full object-cover"
                    name={[carrier?.logo]}
                    canPreview={false}
                  />
                ) : (
                  <CourierIcon />
                )}
              </span>
            </Tooltip>
          )}
          {item?.isActive === false && (
            <span className="text-[11px] bg-red-200 font-medium text-red-900 border border-gray-200 rounded-full px-2 py-0.5">
              Inactive
            </span>
          )}
          {validityState.key && (
            <Tooltip title={validityState.tooltip} placement="top">
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                  validityState.key === "invalid"
                    ? "border-red-200 bg-red-50 text-red-700"
                    : "border-amber-200 bg-amber-50 text-amber-700"
                }`}
              >
                <span className="inline-flex h-3.5 w-3.5 items-center justify-center overflow-hidden">
                  <WarningIcon />
                </span>
                <span>{validityState.label}</span>
              </span>
            </Tooltip>
          )}
        </div>
        {item?.isNew && allowManage ? (
          <div
            onClick={async (event) => {
              event?.stopPropagation();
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
                  label: isPending
                    ? "Updating..."
                    : item?.isActive === false
                      ? "Mark as Active"
                      : "Mark as Inactive",
                  onClick: async () => {
                    if (isPending) return;
                    MyConfirm({
                      title:
                        item?.isActive === false
                          ? "Mark courier rate as active?"
                          : "Mark courier rate as inactive?",
                      content:
                        item?.isActive === false
                          ? "This rate will become active and available again."
                          : "This rate will be marked inactive and moved out of the active list.",
                      okText: item?.isActive === false ? "Mark Active" : "Mark Inactive",
                      cancelText: "Cancel",
                      onOk: async () => {
                        await onToggleVisibility(item);
                      },
                    });
                  },
                },
                {
                  label: "Clone",
                  onClick: () => {
                    if (isPending) return;
                    setCloneRate(item?._id);
                  },
                },
                {
                  label: "Delete",
                  color: "red",
                  onClick: async () => {
                    if (isPending) return;
                    MyConfirm({
                      title: "Delete courier rate?",
                      content: "This action cannot be undone.",
                      okText: "Delete",
                      cancelText: "Cancel",
                      okButtonProps: { danger: true },
                      cancelButtonProps: { type: "default" },
                      onOk: async () => {
                        await deleteHandler(item?._id, {
                          onSuccess: async () => {
                            await getListHandler({
                              vendor: values?.vendor,
                              validityStatus: validityFilter,
                              forceRefresh: true,
                            });
                          },
                        });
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
  };

  return (
    <div className={"flex flex-col gap-2 bg-white rounded-md overflow-hidden"}>
      <div className={"text-sm border-b p-2 bg-black text-white"}>Delivery Type</div>
      <div className={"flex flex-col gap-2 px-2"}>
        {delivery?.map((item, key) =>
          item?.isActive === false ? null : renderDeliveryItem(item, key, false)
        )}
        {inactiveDelivery.length > 0 && (
          <div className="border border-gray-100 rounded-md bg-gray-50/60">
            <button
              type="button"
              className="w-full flex items-center justify-between px-2 py-2 text-sm font-medium text-gray-600"
              onClick={() => setIsInactiveCollapsed((prev) => !prev)}
            >
              <span>Inactive Rates</span>
              <span className="text-xs text-gray-500">
                {isInactiveCollapsed ? `Show ${inactiveDelivery.length}` : "Hide"}
              </span>
            </button>
            {!isInactiveCollapsed && (
              <div className="flex flex-col gap-2 px-2 pb-2">
                {delivery?.map((item, key) =>
                  item?.isActive === false ? renderDeliveryItem(item, key, true) : null
                )}
              </div>
            )}
          </div>
        )}
        {allowCreate && (
          <div
            className={`flex items-center gap-2 pb-2 border-b text-sm ${
              allowManage === false ? "opacity-60 cursor-not-allowed" : "cursor-pointer"
            }`}
            onClick={() => {
              if (allowManage === false) return;
              onAddDelivery();
            }}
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

export default DeliveryTypeComponent;
