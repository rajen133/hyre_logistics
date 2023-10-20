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
}
function AdBsForm({ isRequired, name, label, size }: PropsInterface) {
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
