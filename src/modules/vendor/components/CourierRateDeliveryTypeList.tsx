import React, { useContext, useMemo, useState } from "react";
import { Form, Formik, useFormikContext } from "formik";
import { Tooltip } from "antd";
import {
  CourierIcon,
  MyFormSubmitButton,
  MyInput,
  MyModal,
  MyMoreOption,
  ViewFile,
} from "components";
import { OptionContext } from "context";
import { CourierRateContext } from "../context";
import { CourierRateFormik } from "../helpers";
import { ICountryShippingRateForm, ICourierDeliveryRateForm, ICourierRateForm } from "../interface";
import { AppIconType } from "interfaces";
import * as yup from "yup";
import {
  getCountryOptions,
  getDeliveryTypeOptions,
  getIconsHandler,
  getVendorOptions,
} from "utils";
import { sortVendorsByName } from "./courierRateFormUtils";

type CloneRateFormValues = {
  vendor?: string;
  deliveryType?: string;
  sourceCountry?: string;
  destinationCountry?: string;
  courierRateID: string;
};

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
      await setFieldValue("selectedDeliveryIndex", "");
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
              className={` flex items-center justify-between  cursor-pointer  ${
                isSelected ? "text-blue-500" : ""
              }`}
              key={key}
              onClick={() => selectDeliveryType(String(key), e?.isNew)}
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
  vendor?: string;
  closeHandler(): void;
  sourceCountry?: string;
  destinationCountry?: string;
  deliveryType?: string;
}) => {
  const {
    options: { deliveryTypes, vendors },
  } = useContext(OptionContext);
  const sortedVendors = useMemo(() => sortVendorsByName(vendors), [vendors]);
  const { cloneRateSlapHandler, getListHandler } = useContext(CourierRateContext);
  const onSubmitHandler = async (values: CloneRateFormValues) => {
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

export default DeliveryTypeComponent;
