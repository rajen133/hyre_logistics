import React, { useContext } from "react";
import {
  AmountTypeEnum,
  IconTypeEnum,
  PolicyTypeEnum,
  YearTypeEnum,
} from "interfaces";
import { OptionContext } from "context";
import { MyCheckInput, MySelectField, MyTextField } from "components";
import { capitalizeAfterSpace, decodeYearOptionsHandler } from "utils";

function EditRulePolicyForm() {
  const {
    options: { yearOptions },
  } = useContext(OptionContext);
  //   "value_type": "percentage"
  return (
    <>
      <div className={"grid grid-cols-2 gap-2 items-start"}>
        <MySelectField
          isRequired
          name={"year_id"}
          label={"Year"}
          option={{
            selectOptions: decodeYearOptionsHandler(
              yearOptions,
              YearTypeEnum.FISCAL,
            ),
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
            {[AmountTypeEnum.PERCENTAGE, AmountTypeEnum.AMOUNT].map(
              (e, key) => {
                return (
                  <MyCheckInput
                    label={capitalizeAfterSpace(e)}
                    name={"value_type"}
                    iconType={IconTypeEnum.RADIO}
                    key={key}
                    defaultValue={e}
                  />
                );
              },
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default EditRulePolicyForm;
