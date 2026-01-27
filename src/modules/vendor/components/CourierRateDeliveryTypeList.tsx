import React, { useContext, useState } from "react";
import { useFormikContext } from "formik";
import { Tooltip } from "antd";
import { CourierIcon, MyMoreOption, ViewFile } from "components";
import { OptionContext } from "context";
import { CourierRateContext } from "../context";
import { CourierRateFormik } from "../helpers";
import { ICountryShippingRateForm, ICourierDeliveryRateForm, ICourierRateForm } from "../interface";
import { AppIconType } from "interfaces";
import { getIconsHandler } from "utils";
import CloneRateSlapModal from "./CloneRateSlapModal";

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
  const { deleteHandler, getListHandler } = useContext(CourierRateContext);
  const AddIcon = getIconsHandler(AppIconType.ADD);
  const { values, setFieldValue } = useFormikContext<ICourierRateForm>();
  const [cloneRate, setCloneRate] = useState<string | undefined>(undefined);
  const selectedCountry = values?.country?.[countryIndex] as ICountryShippingRateForm;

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

  return (
    <div className={"flex flex-col gap-2 bg-white rounded-md overflow-hidden"}>
      <div className={"text-sm border-b p-2 bg-black text-white"}>Delivery Type</div>
      <div className={"flex flex-col gap-2 px-2"}>
        {delivery?.map((e, key) => {
          const isSelected = String(key) == selectedDeliveryType;
          const carrier = carriers?.find((item) => item?._id === e?.carrierId);
          const carrierName = carrier?.name;
          return (
            <div
              className={`flex items-center justify-between py-1.5 ${
                allowManage === false ? "opacity-60 cursor-not-allowed" : "cursor-pointer"
              } ${isSelected ? "text-blue-500" : ""}`}
              key={key}
              onClick={() => {
                if (allowManage === false) return;
                selectDeliveryType(String(key), e?.isNew);
              }}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="truncate">
                  {e?.deliveryType ? deliveryTypeObject?.[e?.deliveryType]?.name : `New ${key + 1}`}
                </span>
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
              </div>
              {e?.isNew && allowManage ? (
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
