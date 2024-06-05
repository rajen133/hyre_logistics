import React, { useContext } from "react";
import { YearTypeEnum } from "interfaces";
import { OptionContext } from "context";
import { MySelectField, MyTextField } from "components";
import {
  decodeSalaryTopicOptionsHandler,
  decodeYearOptionsHandler,
} from "utils";
import { useFormikContext } from "formik";

function EditBasicSalaryForm() {
  const {
    options: { salaryTopicOptions, yearOptions },
  } = useContext(OptionContext);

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
        <MySelectField
          isRequired
          name={"salary_topic_id"}
          label={"Salary Category"}
          option={{
            selectOptions: decodeSalaryTopicOptionsHandler(salaryTopicOptions),
          }}
        />
        <MyTextField
          isRequired
          type={"number"}
          name={"basic_salary"}
          label={"Basic Salary"}
          placeholder={"eg: 20,000"}
        />
      </div>
    </>
  );
}

export default EditBasicSalaryForm;
