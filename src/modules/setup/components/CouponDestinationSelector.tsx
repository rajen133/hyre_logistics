import React, { useState } from "react";
import { Select, Tag } from "antd";
import { DownOutlined, RightOutlined } from "@ant-design/icons";
import { LocationIcon, MyInput } from "components";

const mockCountries = [
  { name: "Afghanistan", deliveryCount: 2, deliveryTypes: ["Standard", "Express", "Premium"] },
  { name: "Bangladesh", deliveryCount: 2, deliveryTypes: ["Standard", "Express", "Premium"] },
  { name: "India", deliveryCount: 3, deliveryTypes: ["Standard", "Express", "Premium"] },
];

function CouponDestinationSelector() {
  const [expandedKeys, setExpandedKeys] = useState<string[]>([
    mockCountries[0].name,
    mockCountries[1].name,
  ]);
  const [selectedDeliveryTypes, setSelectedDeliveryTypes] = useState<Record<string, string[]>>({});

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

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      {/* Source Country Header */}
      <div className="flex items-center bg-[#4B5563] px-4 py-4 gap-4">
        <div className="flex items-center gap-2 text-white min-w-[140px]">
          <LocationIcon className="ml-3" />
          <span className="text-sm font-medium">Source Country</span>
        </div>
        <Select
          defaultValue="NEPAL"
          size="large"
          className="flex-1"
          options={[{ label: "Nepal", value: "NEPAL" }]}
        />
      </div>

      <div className="flex justify-end px-2 py-4 ">
        <MyInput name="selectAllCarrier" inputType="checkbox" label="Apply to all courier rates" />
      </div>

      <div className="bg-white divide-y divide-gray-100">
        {mockCountries.map((country) => {
          const fieldName = `destinationCountry_${country.name}`;
          const isExpanded = expandedKeys.includes(country.name);
          const selected = selectedDeliveryTypes[country.name] || [];

          return (
            <div key={country.name} className="px-4 py-3">
              {/* Country Row */}
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => toggleExpand(country.name)}
                  className="text-gray-500 w-4"
                >
                  {isExpanded ? <DownOutlined /> : <RightOutlined />}
                </button>
                <div className="flex items-center">
                  <MyInput name={fieldName} inputType="checkbox" label="" />
                </div>
                <div className="flex flex-col -ml-4">
                  <span className="text-md ">{country.name}</span>
                  <span className="text-xs text-gray-400 leading-5">
                    {country.deliveryCount} delivery types available
                  </span>
                </div>
              </div>

              {/* Expanded Content */}
              {isExpanded && (
                <div className="ml-16 mt-3 space-y-3">
                  <span className="text-xs font-semibold text-gray-400 tracking-wider uppercase">
                    Delivery Types
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {country.deliveryTypes.map((type) => (
                      <Tag
                        key={type}
                        onClick={() => toggleDeliveryType(country.name, type)}
                        className={`cursor-pointer rounded-full px-3 py-0.5 text-sm border select-none ${
                          selected.includes(type)
                            ? "bg-black border text-white"
                            : "bg-gray-100 border-gray-200"
                        }`}
                      >
                        {type}
                      </Tag>
                    ))}
                  </div>
                  <div className="border-l-2 border-gray-200 pl-3 py-1">
                    <span className="text-sm text-gray-400 italic">
                      {selected.length === 0
                        ? "Select a delivery type to view available carriers"
                        : "No carriers available"}
                    </span>
                  </div>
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
