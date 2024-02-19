import React, { useContext, useEffect, useState } from "react";
import { MyADDateField, MyBSDateField } from "components";
import { AppContext } from "context";
import { DateTypeEum } from "interfaces";
import NepaliDate from "nepali-date-converter";

interface PropsInterface {
  label?:
    | string
    | {
        bsLabel?: string;
        adLabel?: string;
      };
  inputSize?: "sm" | "lg" | "md";
  isRequired?: boolean;
  name:
    | string
    | {
        bsName?: string;
        adName?: string;
      };
  styleType?: "switch" | "show-all";
  minDate?: Date;
  maxDate?: Date;
  disabled?: boolean;
  changeCB?(value);
}
function AdBsForm({
  isRequired,
  name,
  label,
  inputSize,
  styleType,
  minDate,
  maxDate,
  changeCB,
  disabled,
}: PropsInterface) {
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const [bsMinDate, setBsMinDate] = useState();
  const [bsMaxDate, setBsMaxDate] = useState();
  const defaultDatePicker = profileDetails?.preference?.default_datepicker;
  const isDefaultDateBS = defaultDatePicker === DateTypeEum.NEPALI;
  const [defaultActive, setDefaultActive] = useState<"BS" | "AD">(
    isDefaultDateBS ? "BS" : "AD"
  );
  const [changeDateName, setChangeDateName] = useState<"BS" | "AD">(null);
  const onChangeDate = (name: "BS" | "AD") => {
    if (!changeDateName) {
      setChangeDateName(name);
    }
  };
  const isBSDateChangedInitially = changeDateName === "BS";
  const isADDateChangedInitially = changeDateName === "AD";
  const adName = typeof name !== "string" && name?.adName;
  const bsName = typeof name !== "string" && name?.bsName;
  const adLabel = typeof label !== "string" && label?.adLabel;
  const bsLabel = typeof label !== "string" && label?.bsLabel;
  const defaultName = typeof name === "string" && name;
  const defaultLabel = typeof label === "string" && label;
  useEffect(() => {
    if (minDate) {
      let bsMinDate: any = NepaliDate.fromAD(minDate).getBS();
      bsMinDate = `${bsMinDate?.year}-${bsMinDate?.month + 1}-${
        bsMinDate?.date
      }`;
      setBsMinDate(bsMinDate);
    }
    if (maxDate) {
      let bsMaxDate: any = NepaliDate.fromAD(maxDate).getBS();
      bsMaxDate = `${bsMaxDate?.year}-${bsMaxDate?.month + 1}-${
        bsMaxDate?.date
      }`;
      setBsMaxDate(bsMaxDate);
    }
  }, [minDate, maxDate]);
  if (styleType === "switch") {
    const isADActive = defaultActive === "AD";
    return (
      <div className={"input_container"}>
        <div className={"flex items-center justify-between"}>
          <span className={"input_label"}>
            {isADActive ? `${adLabel} (AD)` : `${bsLabel} (BS)`}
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
            disabled={disabled}
            inputSize={inputSize}
            changeCB={() => {
              onChangeDate("AD");
            }}
            skipUpdateForAnotherDate={isBSDateChangedInitially}
            name={adName}
            bsDateFieldName={bsName}
          />
        ) : (
          <MyBSDateField
            disabled={disabled}
            skipUpdateForAnotherDate={isADDateChangedInitially}
            changeCB={() => {
              onChangeDate("BS");
            }}
            inputSize={inputSize}
            name={bsName}
            adDateFieldName={adName}
          />
        )}
      </div>
    );
  } else if (styleType === "show-all") {
    return (
      <>
        <MyADDateField
          disabled={disabled}
          inputSize={inputSize}
          changeCB={() => {
            onChangeDate("AD");
          }}
          skipUpdateForAnotherDate={isBSDateChangedInitially}
          name={adName}
          bsDateFieldName={bsName}
          label={adLabel}
          abbreviation={"AD"}
          isRequired={isRequired}
        />
        <MyBSDateField
          disabled={disabled}
          skipUpdateForAnotherDate={isADDateChangedInitially}
          changeCB={() => {
            onChangeDate("BS");
          }}
          inputSize={inputSize}
          abbreviation={"BS"}
          name={bsName}
          adDateFieldName={adName}
          label={bsLabel}
          isRequired={isRequired}
        />
      </>
    );
  }
  if (isDefaultDateBS) {
    return (
      <MyBSDateField
        disabled={disabled}
        skipUpdateForAnotherDate={false}
        inputSize={inputSize}
        abbreviation={defaultLabel && "BS"}
        name={`${defaultName}_bs_name_default`}
        adDateFieldName={defaultName}
        label={defaultLabel}
        isRequired={isRequired}
        minDate={bsMinDate}
        maxDate={bsMaxDate}
        changeCB={changeCB}
      />
    );
  }
  return (
    <MyADDateField
      maxDate={maxDate}
      disabled={disabled}
      minDate={minDate}
      skipUpdateForAnotherDate={false}
      inputSize={inputSize}
      abbreviation={defaultLabel && "AD"}
      name={defaultName}
      changeCB={changeCB}
      adDateFieldName={defaultName}
      label={defaultLabel}
      isRequired={isRequired}
    />
  );
}

export default AdBsForm;
