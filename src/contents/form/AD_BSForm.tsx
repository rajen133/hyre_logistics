import React, { useState } from "react";
import { MyBSDateField, MyADDateField } from "components";
interface PropsInterface {
  label?: {
    bsLabel: string;
    adLabel: string;
  };
  size?: "sm" | "lg" | "md";
  isRequired?: boolean;
  name: {
    bsName: string;
    adName: string;
  };
  styleType?: "switch" | "show-all";
}
function AdBsForm({
  isRequired,
  name,
  label,
  size,
  styleType = "show-all",
}: PropsInterface) {
  const [defaultActive, setDefaultActive] = useState<"BS" | "AD">("AD");
  const [changeDateName, setChangeDateName] = useState<"BS" | "AD">(null);
  const onChangeDate = (name: "BS" | "AD") => {
    if (!changeDateName) {
      setChangeDateName(name);
    }
  };
  const isBSDateChangedInitially = changeDateName === "BS";
  const isADDateChangedInitially = changeDateName === "AD";
  /*
    *** implementation logic ***
        let initialChange = "AD"
        then
            on change BS date, AD date should not change
        onwards
            on change AD date, BS date should change
   */
  if (styleType === "switch") {
    const isADActive = defaultActive === "AD";
    return (
      <div className={"input_container"}>
        <div className={"flex items-center justify-between"}>
          <span className={"input_label"}>
            {isADActive ? `${label?.adLabel} (AD)` : `${label?.bsLabel} (BS)`}
          </span>
          <div
            className={
              "flex text-[12px] rounded-md cursor-pointer overflow-hidden"
            }
          >
            <div
              onClick={() => setDefaultActive("AD")}
              className={`${
                isADActive ? "bg-primary text-white" : "bg-gray-50"
              } p-1 px-2`}
            >
              AD
            </div>
            <div
              onClick={() => setDefaultActive("BS")}
              className={`${
                !isADActive ? "bg-primary text-white" : "bg-gray-50"
              } p-1 px-2`}
            >
              BS
            </div>
          </div>
        </div>
        {isADActive ? (
          <MyADDateField
            inputSize={size}
            changeCB={() => {
              onChangeDate("AD");
            }}
            skipUpdateForAnotherDate={isBSDateChangedInitially}
            name={name.adName}
            bsDateFieldName={name.bsName}
          />
        ) : (
          <MyBSDateField
            skipUpdateForAnotherDate={isADDateChangedInitially}
            changeCB={() => {
              onChangeDate("BS");
            }}
            inputSize={size}
            name={name.bsName}
            adDateFieldName={name.adName}
          />
        )}
      </div>
    );
  }
  return (
    <>
      <MyADDateField
        inputSize={size}
        changeCB={() => {
          onChangeDate("AD");
        }}
        skipUpdateForAnotherDate={isBSDateChangedInitially}
        name={name.adName}
        bsDateFieldName={name.bsName}
        label={label.adLabel}
        abbreviation={"AD"}
        isRequired={isRequired}
      />
      <MyBSDateField
        skipUpdateForAnotherDate={isADDateChangedInitially}
        changeCB={() => {
          onChangeDate("BS");
        }}
        inputSize={size}
        abbreviation={"BS"}
        name={name.bsName}
        adDateFieldName={name.adName}
        label={label.bsLabel}
        isRequired={isRequired}
      />
    </>
  );
}

export default AdBsForm;
