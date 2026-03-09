import React from "react";
import { Segmented } from "antd";

interface ISegmented<T extends string = string> {
  activeTab: T;
  setActiveTab(value: T): void;
  tabs: { label: string | React.ReactNode; key: T }[];
}
function MySegmented<T extends string = string>({ activeTab, tabs, setActiveTab }: ISegmented<T>) {
  return (
    <Segmented
      size={"middle"}
      value={activeTab}
      onChange={(value) => {
        setActiveTab(value as T);
      }}
      options={tabs?.map((e) => {
        return {
          label: e?.label,
          value: e?.key,
        };
      })}
    />
  );
}

export default MySegmented;
