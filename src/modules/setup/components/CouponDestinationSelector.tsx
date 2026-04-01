import React, { useState, useEffect, useContext, useMemo, useRef } from "react";
import { Select, Tag } from "antd";
import { DownOutlined, InfoCircleOutlined, RightOutlined } from "@ant-design/icons";
import { LocationIcon, MyInput, PackageBox } from "components";
import { ICarrier } from "interfaces";
import { useFormikContext } from "formik";
import { CourierRateContext } from "modules/vendor/context";
import { capitalizeFirstLetter } from "utils";
import { OptionContext } from "context";

function CouponDestinationSelector() {
  const { values } = useFormikContext<any>();

  const { getListHandler, lists } = useContext(CourierRateContext);
  const {
    optionObject: { deliveryTypeObject },
    options: { carriers: carrierOptions },
  } = useContext(OptionContext);

  const [expandedKeys, setExpandedKeys] = useState<string[]>([]);
  const [selectedDeliveryTypes, setSelectedDeliveryTypes] = useState<Record<string, string[]>>({});
  const [selectedCarriers, setSelectedCarriers] = useState<Record<string, string[]>>({});
  const [selectedCourierRateIds, setSelectedCourierRateIds] = useState<Record<string, string[]>>(
    {}
  );
  const { setFieldValue } = useFormikContext<any>();
  const excludeHandlingCharge = values?.courierOffer?.excludeHandlingCharge || false;
  const initializedRef = useRef(false);

  const isFirstRender = useRef(true);

  useEffect(() => {
    if (Array.isArray(values?.vendor) && values.vendor.length === 1) {
      getListHandler({ vendor: values.vendor[0] });
    }
  }, [values?.vendor]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    initializedRef.current = false;
    setSelectedDeliveryTypes({});
    setSelectedCarriers({});
    setExpandedKeys([]);
  }, [values?.vendor]);

  // Initialize selections from existing courierRateIds
  const existingCourierRateIds: string[] = values?.courierOffer?.courierRateIds || [];
  useEffect(() => {
    if (initializedRef.current) return;
    if (!lists?.docs?.length || !existingCourierRateIds.length) return;

    const newDeliveryTypes: Record<string, string[]> = {};
    const newCarriers: Record<string, string[]> = {};
    const newCourierRateIds: Record<string, string[]> = {};

    lists.docs.forEach((item: any) => {
      if (!existingCourierRateIds.includes(item._id)) return;
      const country = item.destinationCountry || "UNKNOWN";
      const deliveryTypeId = item.deliveryType;

      if (!newDeliveryTypes[country]) newDeliveryTypes[country] = [];
      if (!newCarriers[country]) newCarriers[country] = [];
      if (!newCourierRateIds[country]) newCourierRateIds[country] = [];

      if (!newDeliveryTypes[country].includes(deliveryTypeId))
        newDeliveryTypes[country].push(deliveryTypeId);
      if (item.carrierId && !newCarriers[country].includes(item.carrierId))
        newCarriers[country].push(item.carrierId);
      if (!newCourierRateIds[country].includes(item._id)) newCourierRateIds[country].push(item._id);
    });

    setSelectedDeliveryTypes(newDeliveryTypes);
    setSelectedCarriers(newCarriers);
    setSelectedCourierRateIds(newCourierRateIds);
    initializedRef.current = true;
  }, [lists, existingCourierRateIds.length]);

  useEffect(() => {
    const ids = Object.values(selectedCourierRateIds).flat().filter(Boolean);

    setFieldValue("courierOffer.courierRateIds", Array.from(new Set(ids)));
  }, [selectedCourierRateIds, setFieldValue]);

  const countries = useMemo(() => {
    if (!lists?.docs || !Array.isArray(lists.docs)) return [];

    const grouped: Record<string, any> = {};

    lists.docs.forEach((item: any) => {
      const countryName = item.destinationCountry || "UNKNOWN";

      // Create country if not exists
      if (!grouped[countryName]) {
        grouped[countryName] = {
          name: countryName,
          sourceCountry: item.sourceCountry,
          deliveryTypes: [],
          carriers: {},
        };
      }

      const deliveryTypeId = item.deliveryType;

      // Add delivery type
      if (deliveryTypeId && !grouped[countryName].deliveryTypes.includes(deliveryTypeId)) {
        grouped[countryName].deliveryTypes.push(deliveryTypeId);
      }

      if (!grouped[countryName].carriers[deliveryTypeId]) {
        grouped[countryName].carriers[deliveryTypeId] = [];
      }

      if (item.carrierId) {
        const carrierName =
          carrierOptions.find((c) => c._id === item.carrierId)?.name || item.carrierId;
        grouped[countryName].carriers[deliveryTypeId].push({
          id: item.carrierId,
          name: carrierName,
          courierRateId: item._id,
          baseCharge: item.baseCharge ?? 0,
        });
      }
    });

    return Object.values(grouped).map((country: any) => ({
      ...country,
      deliveryCount: country.deliveryTypes.length,
    }));
  }, [lists]);

  const sourceCountry = countries?.[0]?.sourceCountry;

  const toggleExpand = (name: string) => {
    setExpandedKeys((prev) =>
      prev.includes(name) ? prev.filter((k) => k !== name) : [...prev, name]
    );
  };

  const toggleDeliveryType = (country: string, type: string) => {
    setSelectedDeliveryTypes((prev) => {
      const current = prev[country] || [];
      return {
        ...prev,
        [country]: current.includes(type) ? current.filter((t) => t !== type) : [...current, type],
      };
    });
  };

  const toggleCarrier = (country: string, carrier: ICarrier) => {
    setSelectedCarriers((prev) => {
      const current = prev[country] || [];
      const next = current.includes(carrier.id)
        ? current.filter((id) => id !== carrier.id)
        : [...current, carrier.id];

      return {
        ...prev,
        [country]: next,
      };
    });

    setSelectedCourierRateIds((prev) => {
      const current = prev[country] || [];
      const hasRate = current.includes(carrier.courierRateId);
      const next = hasRate
        ? current.filter((id) => id !== carrier.courierRateId)
        : [...current, carrier.courierRateId];

      return {
        ...prev,
        [country]: next,
      };
    });
  };

  const selectAllCarriers = (country: string, carriers: ICarrier[]) => {
    const allIds = carriers.map((c) => c.id);
    const allRateIds = carriers.map((c) => c.courierRateId);

    setSelectedCarriers((prev) => {
      const current = prev[country] || [];
      const allSelected = allIds.every((id) => current.includes(id));

      return {
        ...prev,
        [country]: allSelected
          ? current.filter((id) => !allIds.includes(id))
          : [...new Set([...current, ...allIds])],
      };
    });

    setSelectedCourierRateIds((prev) => {
      const current = prev[country] || [];
      const allSelected = allRateIds.every((id) => current.includes(id));

      return {
        ...prev,
        [country]: allSelected
          ? current.filter((id) => !allRateIds.includes(id))
          : [...new Set([...current, ...allRateIds])],
      };
    });
  };

  const getAppliedCount = (country: string) => (selectedCarriers[country] || []).length;

  if (!countries.length) {
    return <div className="p-4 text-sm text-gray-500">No courier rates available</div>;
  }

  return (
    <div className="rounded-xl overflow-hidden">
      {/* Source Country */}
      <div className="flex items-center bg-[#4B5563] px-4 py-4 gap-4">
        <div className="flex items-center gap-2 text-white min-w-[140px]">
          <LocationIcon className="ml-3" />
          <span className="text-sm font-medium">Source Country</span>
        </div>

        <Select
          value={capitalizeFirstLetter(sourceCountry)}
          size="large"
          className="flex-1 !bg-white !rounded-md !text-black"
          popupClassName="!bg-white !text-black"
          options={[
            {
              label: sourceCountry,
              value: sourceCountry,
            },
          ]}
        />
      </div>

      {/* Select All */}
      <div className="flex justify-end px-2 py-4 bg-white ">
        <MyInput
          name="selectAllCarrier"
          inputType="checkbox"
          label="Apply to all courier rates"
          checked={countries.every((country) => {
            const selectedTypes = selectedDeliveryTypes[country.name] || [];
            const selectedCarriersList = selectedCarriers[country.name] || [];

            const allTypesSelected = selectedTypes.length === country.deliveryTypes.length;

            const allCarrierIds = (Object.values(country.carriers) as ICarrier[][])
              .flat()
              .map((c) => c.id);

            const allCarriersSelected = selectedCarriersList.length === allCarrierIds.length;

            return allTypesSelected && allCarriersSelected;
          })}
          onChange={(isChecked) => {
            if (isChecked) {
              const allDeliveryTypes = countries.reduce(
                (acc, country) => {
                  acc[country.name] = [...country.deliveryTypes];
                  return acc;
                },
                {} as Record<string, string[]>
              );

              const allCarriers = countries.reduce(
                (acc, country) => {
                  const allCarrierIds = (Object.values(country.carriers) as ICarrier[][])
                    .flat()
                    .map((carrier) => carrier.id);

                  acc[country.name] = allCarrierIds;
                  return acc;
                },
                {} as Record<string, string[]>
              );

              const allCourierRates = countries.reduce(
                (acc, country) => {
                  const allCourierRateIds = (Object.values(country.carriers) as ICarrier[][])
                    .flat()
                    .map((carrier) => carrier.courierRateId);

                  acc[country.name] = allCourierRateIds;
                  return acc;
                },
                {} as Record<string, string[]>
              );

              setSelectedDeliveryTypes(allDeliveryTypes);
              setSelectedCarriers(allCarriers);
              setSelectedCourierRateIds(allCourierRates);
              setExpandedKeys(countries.map((c) => c.name));
            } else {
              setSelectedDeliveryTypes({});
              setSelectedCarriers({});
              setSelectedCourierRateIds({});
            }
          }}
        />
      </div>

      {/* Countries */}
      <div className="bg-white">
        {countries.map((country) => {
          const isExpanded = expandedKeys.includes(country.name);
          const selected = selectedDeliveryTypes[country.name] || [];

          return (
            <div key={country.name} className="px-4 py-3">
              {/* Country Row */}
              <div className="flex items-center gap-4 justify-between">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => toggleExpand(country.name)}
                    className="text-gray-500 w-4"
                  >
                    {isExpanded ? <DownOutlined /> : <RightOutlined />}
                  </button>

                  <MyInput
                    inputType="checkbox"
                    name={`destination_${country.name}`}
                    checked={selected.length === country.deliveryTypes.length}
                    onChange={(isChecked) => {
                      setSelectedDeliveryTypes((prev) => ({
                        ...prev,
                        [country.name]: isChecked ? [...country.deliveryTypes] : [],
                      }));

                      const carrierList = (Object.values(country.carriers) as ICarrier[][]).flat();
                      const allCarrierIds = carrierList.map((c) => c.id);
                      const allCourierRateIds = carrierList.map((c) => c.courierRateId);

                      setSelectedCarriers((prev) => ({
                        ...prev,
                        [country.name]: isChecked ? allCarrierIds : [],
                      }));

                      setSelectedCourierRateIds((prev) => ({
                        ...prev,
                        [country.name]: isChecked ? allCourierRateIds : [],
                      }));

                      if (isChecked && !expandedKeys.includes(country.name)) {
                        toggleExpand(country.name);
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

                {getAppliedCount(country.name) > 0 && (
                  <span className="text-xs font-semibold bg-black text-white rounded-md px-3 py-1">
                    {getAppliedCount(country.name)} APPLIED
                  </span>
                )}
              </div>

              {/* Expanded */}
              {isExpanded && (
                <div className="ml-16 mt-3 space-y-3">
                  <span className="text-xs font-semibold text-gray-400 uppercase">
                    Delivery Types
                  </span>

                  <div className="flex flex-wrap gap-2">
                    {country.deliveryTypes.map((typeId) => (
                      <Tag
                        key={typeId}
                        onClick={() => toggleDeliveryType(country.name, typeId)}
                        className={`cursor-pointer rounded-2xl ${
                          selected.includes(typeId) ? "bg-black text-white" : "bg-gray-100"
                        }`}
                      >
                        {deliveryTypeObject[typeId]?.name || typeId}
                      </Tag>
                    ))}
                  </div>

                  {selected.map((typeId) => {
                    const carriers = country.carriers[typeId] || [];
                    if (!carriers.length) return null;

                    const selectedCarrierIds = selectedCarriers[country.name] || [];
                    const carrierIds = carriers.map((c) => c.id);

                    const isAllSelected = carrierIds.every((id) => selectedCarrierIds.includes(id));

                    return (
                      <div key={typeId} className="ml-3">
                        <div className="flex justify-between mb-2">
                          <span className="text-xs text-gray-400 uppercase">
                            {deliveryTypeObject[typeId]?.name || typeId} Delivery Types
                          </span>

                          <button
                            onClick={() => selectAllCarriers(country.name, carriers)}
                            className="text-xs uppercase"
                          >
                            {isAllSelected ? "Clear All" : "Select All"}
                          </button>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          {carriers.map((carrier) => {
                            const isChecked = selectedCarrierIds.includes(carrier.id);

                            return (
                              <div
                                key={carrier.id}
                                className={`flex items-center gap-2 border p-2 cursor-pointer rounded-md ${
                                  isChecked ? "bg-[#F3F3F3]" : ""
                                }`}
                                onClick={() => toggleCarrier(country.name, carrier)}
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
    </div>
  );
}

export default CouponDestinationSelector;
