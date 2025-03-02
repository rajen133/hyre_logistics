import React, { useContext, useEffect, useMemo, useState } from "react";
import { FieldArray, useFormikContext } from "formik";
import {
  MyButton,
  MyFormSubmitButton,
  MyInput,
  MyTab,
  MyTable,
} from "components";
import {
  ICountryShippingRateForm,
  ICourierDeliveryRateForm,
  ICourierRateForm,
} from "../interface";
import { OptionContext } from "context";
import {
  getCountryOptions,
  getDeliveryTypeOptions,
  getIconsHandler,
  getVendorOptions,
} from "utils";
import { CourierRateContext } from "../context";
import { CourierRateFormik, mapCourierRatesToPayload } from "../helpers";
import {
  AppIconType,
  CourierRateType,
  ICourierRateCharge,
  ITableColumns,
} from "interfaces";

function EditCourierRateForm() {
  const { values, setFieldValue } = useFormikContext<ICourierRateForm>();
  const [selectedCountryIndex, setSelectedCountryIndex] = useState<string>("");
  const [selectedDeliveryTypeIndex, setDeliveryTypeIndex] = useState("");
  const [formIndex, setFormIndex] = useState("");

  const {
    options: { vendors },
    optionObject: { deliveryTypeObject },
  } = useContext(OptionContext);
  const { getListHandler, lists, isLoading } = useContext(CourierRateContext);

  useEffect(() => {
    (async () => {
      if (!values?.vendor) return;
      await getListHandler({ id: values?.vendor });
    })();
  }, [values?.vendor]);
  useEffect(() => {
    if (!values?.vendor || isLoading || !lists || lists?.docs?.length < 1) {
      return;
    }
    (async () => {
      const courierRateCountry = mapCourierRatesToPayload(lists?.docs);
      await setFieldValue("country", courierRateCountry);
      setSelectedCountryIndex("0");
    })();
  }, [lists, values?.vendor, isLoading]);

  const countryList = useMemo(() => {
    return values?.country || [];
  }, [values?.country]);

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
  };
  console.log(values);
  const selectableCountry = () => {
    const countries = getCountryOptions();
    return countries?.filter((e) => {
      const selectedCountry = values?.country?.[
        selectedCountryIndex
      ] as ICountryShippingRateForm;
      if (selectedCountry?.destinationCountry == e?.value) {
        return true;
      }
      return !values?.country?.some((value) => {
        // if (String(countryIndex) == String(selectedCountryIndex)) return false;
        return value?.destinationCountry === e?.value;
      });
    });
  };

  return (
    <div className={"flex flex-col gap-5"}>
      <div className={"grid grid-cols-3 gap-5 items-start"}>
        <MyInput
          label={"Vendor"}
          placeholder={"Select vendor"}
          inputType={"select"}
          name={"vendor"}
          isRequired
          options={getVendorOptions(vendors)}
        />
      </div>
      {values?.vendor && (
        <div>
          <MyTab
            activeTab={String(selectedCountryIndex)}
            setActiveTab={(active) => setSelectedCountryIndex(active)}
            tabs={countryList?.map((e, key) => {
              return {
                label:
                  e?.destinationCountry || (e?.isNew ? `New ${key + 1}` : ""),
                key: String(key),
              };
            })}
            tabBarExtraContent={
              <>
                <MyButton
                  onClick={() => onCreateNewCountry()}
                  size={"middle"}
                  name={"Country"}
                  variant={"outlined"}
                  iconType={AppIconType.ADD}
                />
              </>
            }
          />

          {selectedCountryIndex && (
            <div className={"flex flex-col gap-5"}>
              {selectedCountryDetails?.isNew && (
                <div className={"grid grid-cols-2 gap-10"}>
                  <MyInput
                    disabled
                    name={`country.${selectedCountryIndex}.sourceCountry`}
                    inputType={"select"}
                    placeholder={"Select destination"}
                    label={"Source country"}
                    options={getCountryOptions()}
                  />{" "}
                  <MyInput
                    disabled
                    name={`country.${selectedCountryIndex}.destinationCountry`}
                    inputType={"select"}
                    placeholder={"Select country"}
                    label={"Destination country"}
                    options={selectableCountry()}
                  />
                </div>
              )}
              <div className={"grid grid-cols-[200px_auto] gap-10"}>
                <div>
                  <DeliveryTypeComponent
                    delivery={selectedCountryDetails?.delivery}
                    selectDeliveryType={(index) => setDeliveryTypeIndex(index)}
                    selectedDeliveryType={selectedDeliveryTypeIndex}
                    countryIndex={selectedCountryIndex}
                  />
                </div>

                {selectedDeliveryTypeIndex && (
                  <InputFormComponent
                    countryIndex={selectedCountryIndex}
                    deliveryTypeIndex={selectedDeliveryTypeIndex}
                  />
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
}: {
  countryIndex: string;
  deliveryTypeIndex: string;
}) => {
  const { values } = useFormikContext<ICourierRateForm>();
  const {
    options: { deliveryTypes },
  } = useContext(OptionContext);
  const selectedCountryDetail = useMemo(() => {
    return values?.country?.[countryIndex] as ICountryShippingRateForm;
  }, [values?.country, countryIndex]);

  const selectedDeliveryDetail = useMemo(() => {
    return selectedCountryDetail?.delivery?.[
      deliveryTypeIndex
    ] as ICourierDeliveryRateForm;
  }, [selectedCountryDetail, deliveryTypeIndex]);

  const selectableDeliveryType = () => {
    const deliveryTypeOptions = getDeliveryTypeOptions(deliveryTypes);
    return deliveryTypeOptions?.filter((e) => {
      const countryDetails = values?.country?.[
        countryIndex
      ] as ICountryShippingRateForm;

      const currentDeliveryType = selectedDeliveryDetail.deliveryType;

      if (currentDeliveryType == e?.value) return true;

      return !countryDetails?.delivery?.some((value, formIndex) => {
        return value?.deliveryType === e?.value;
      });
    });
  };
  const formIndexName = `country.${countryIndex}.delivery.${deliveryTypeIndex}`;

  return (
    <div className={"flex flex-col gap-5"}>
      <div className={"grid grid-cols-2 gap-5 items-start"}>
        {selectedDeliveryDetail?.isNew && (
          <MyInput
            inputType={"select"}
            options={selectableDeliveryType()}
            name={`${formIndexName}.deliveryType`}
            isRequired={true}
            label={"Delivery type"}
          />
        )}
        {/*TODO: update name*/}
        <MyInput
          name={`${formIndexName}.baseCharge`}
          label={"Base charge"}
          isRequired
          placeholder={"eg: 200"}
        />
      </div>
      {/*TODO: update name*/}
      <FieldArray
        name={`${formIndexName}.rateSlab`}
        render={({ insert, remove }) => {
          const RateSlabColumn: ITableColumns<ICourierRateCharge>[] = [
            {
              title: "S.N",
              render: (value, record, index) => {
                return <span>{index + 1}.</span>;
              },
            },
            {
              title: "Min. KG.",
              render: (value, record, index) => {
                return (
                  <MyInput
                    inputSize={"small"}
                    name={`${formIndexName}.rateSlab.${index}.minKG`}
                  />
                );
              },
            },
            {
              title: "Max. KG.",
              render: (value, record, index) => {
                return (
                  <MyInput
                    inputSize={"small"}
                    name={`${formIndexName}.rateSlab.${index}.maxKG`}
                  />
                );
              },
            },
            {
              title: "Charge",
              render: (value, record, index) => {
                return (
                  <MyInput name={`${formIndexName}.rateSlab.${index}.charge`} />
                );
              },
            },
            {
              title: "Rate Type",
              render: (value, record, index) => {
                return (
                  <MyInput
                    name={`${formIndexName}.rateSlab.${index}.rateType`}
                    inputType={"select"}
                    options={[
                      {
                        label: "Flat",
                        value: CourierRateType.FLAT,
                      },
                      {
                        label: "Per. KG.",
                        value: CourierRateType.PER_KG,
                      },
                    ]}
                  />
                );
              },
            },
            {
              title: "Action",
              render: (value, record, index) => {
                return (
                  <div className={"flex items-center gap-2"}>
                    <MyButton
                      variant={"outlined"}
                      onClick={() =>
                        insert(index + 1, CourierRateFormik.rateValues())
                      }
                      iconType={AppIconType.ADD}
                    />
                    {index !== 0 && (
                      <MyButton
                        variant={"outlined"}
                        onClick={() => remove(index)}
                        iconType={AppIconType.DELETE}
                      />
                    )}
                  </div>
                );
              },
            },
          ];
          return (
            <div className={"flex flex-col gap-2"}>
              <span className={"text-[1rem] font-bold"}>Rate Slab</span>
              <div>
                <MyTable
                  columns={RateSlabColumn}
                  data={selectedDeliveryDetail?.rateSlab}
                />
              </div>
            </div>
          );
        }}
      />
      <MyFormSubmitButton />
    </div>
  );
};

const DeliveryTypeComponent = ({
  delivery,
  selectDeliveryType,
  selectedDeliveryType,
  countryIndex,
}: {
  delivery: ICourierDeliveryRateForm[];
  selectDeliveryType: (index: string) => void;
  selectedDeliveryType: string;
  countryIndex: string;
}) => {
  const {
    options: { deliveryTypes },
    optionObject: { deliveryTypeObject },
  } = useContext(OptionContext);
  const AddIcon = getIconsHandler(AppIconType.ADD);
  const { values, setFieldValue } = useFormikContext<ICourierRateForm>();
  const onAddDelivery = async () => {
    const deliveryType = [
      ...values?.country?.[countryIndex]?.delivery,
      CourierRateFormik.courierRateValues({
        isNew: true,
      }),
    ];
    await setFieldValue(`country.${countryIndex}.delivery`, deliveryType);
  };

  return (
    <div className={"flex flex-col bg-white border rounded-md overflow-hidden"}>
      <div className={"text-[1rem] border-b py-2 px-2 bg-black text-white"}>
        Delivery Type
      </div>
      <div className={"flex flex-col"}>
        {delivery?.map((e, key) => {
          const isSelected = String(key) == selectedDeliveryType;
          return (
            <div
              className={`px-2 py-2 border-b cursor-pointer  ${isSelected ? "text-blue-500" : ""}`}
              key={key}
              onClick={() => selectDeliveryType(String(key))}
            >
              {e?.deliveryType
                ? deliveryTypeObject?.[e?.deliveryType]?.name
                : `New ${key + 1}`}
            </div>
          );
        })}
        <div
          className={`flex items-center gap-2 px-2 py-2 border-b cursor-pointer `}
          onClick={() => onAddDelivery()}
        >
          <AddIcon /> <span>Add New</span>
        </div>
      </div>
    </div>
  );
};

export default EditCourierRateForm;
