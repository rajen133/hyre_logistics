import React, { useContext } from "react";
import {
  DiscountAmountTypeEnum,
  IconTypeEnum,
  PolicyTypeEnum,
} from "interfaces";
import { OptionContext } from "context";
import { MyCheckInput, MySelectField, MyTextField } from "components";
import { capitalizeAfterSpace, decodeFiscalYearOptionsHandler } from "utils";

function EditRulePolicyForm() {
  const {
    options: { fiscalYearOptions },
  } = useContext(OptionContext);
  return (
    <>
      <div className={"grid grid-cols-2 gap-2 items-start"}>
        <MySelectField
          isRequired
          name={"year_id"}
          label={"Year"}
          option={{
            selectOptions: decodeFiscalYearOptionsHandler(fiscalYearOptions),
          }}
        />
      </div>
      <div className={"grid grid-cols-2 gap-4 items-center"}>
        <MyTextField
          name={"policy"}
          placeholder={"eg: SSF"}
          label={"Policy name"}
          isRequired
        />
        <div className={"flex items-center gap-5 mt-7"}>
          <span className={"input_label"}>Policy Type: </span>
          <div className={"flex items-center gap-2"}>
            {[PolicyTypeEnum.DEDUCTION].map((e, key) => {
              return (
                <MyCheckInput
                  label={capitalizeAfterSpace(e)}
                  name={"policy_type"}
                  iconType={IconTypeEnum.RADIO}
                  key={key}
                  defaultValue={e}
                />
              );
            })}
          </div>
        </div>
        <MyTextField
          name={"value"}
          placeholder={"eg: 200"}
          label={"Value"}
          type={"number"}
          isRequired
        />
        <div className={"flex items-center gap-5 mt-7"}>
          <span className={"input_label"}>Value Type: </span>
          <div className={"flex items-center gap-2"}>
            {[
              DiscountAmountTypeEnum.PERCENTAGE,
              DiscountAmountTypeEnum.AMOUNT,
            ].map((e, key) => {
              return (
                <MyCheckInput
                  label={capitalizeAfterSpace(e)}
                  name={"value_type"}
                  iconType={IconTypeEnum.RADIO}
                  key={key}
                  defaultValue={e}
                />
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}

export default EditRulePolicyForm;
