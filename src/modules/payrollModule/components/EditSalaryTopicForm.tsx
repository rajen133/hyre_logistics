import React, { useContext } from "react";
import { IconTypeEnum, InformationEnum, PayTypeEnum } from "interfaces";
import { OptionContext } from "context";
import { useOptionHook } from "hooks";
import { MyCheckInput, MySelectField, MyTextField } from "components";
import { capitalizeAfterSpace, decodeInformationOptionsHandler } from "utils";

function EditSalaryTopicForm() {
  const {
    optionObjects: { informationOptionsObject },
  } = useContext(OptionContext);
  const { getInformationOptionHandler } = useOptionHook();
  const salaryCategories = getInformationOptionHandler(
    InformationEnum.SALARY_CATEGORY,
  );
  return (
    <>
      <div className={"grid grid-cols-2 gap-2 items-start"}>
        <MyTextField
          isRequired
          name={"topic"}
          label={"Topic"}
          placeholder={"eg: Basic Salary "}
        />
        <MySelectField
          isRequired
          name={"salary_category_id"}
          label={"Salary Category"}
          option={{
            selectOptions: decodeInformationOptionsHandler(salaryCategories),
          }}
        />
      </div>

      <div className={"flex items-center gap-5"}>
        <span className={"input_label"}>Pay type: </span>
        <div className={"flex items-center gap-2"}>
          {[PayTypeEnum.MONTHLY, PayTypeEnum.HOURLY, PayTypeEnum.DAILY].map(
            (e, key) => {
              return (
                <MyCheckInput
                  label={capitalizeAfterSpace(e)}
                  name={"pay_type"}
                  iconType={IconTypeEnum.RADIO}
                  key={key}
                  defaultValue={e}
                  valueTypeBoolean
                />
              );
            },
          )}
        </div>
      </div>
      <div className={"flex items-center gap-5"}>
        {[
          { title: "Festival allowance", name: "festival_allowance" },
          { title: "Taxable", name: "taxable" },
          { title: "Overtime", name: "overtime" },
          { title: "Recurring", name: "is_recurring" },
        ].map((e, key) => {
          return (
            <MyCheckInput
              name={e?.name}
              label={e?.title}
              key={key}
              valueTypeBoolean
            />
          );
        })}
      </div>
    </>
  );
}

export default EditSalaryTopicForm;
