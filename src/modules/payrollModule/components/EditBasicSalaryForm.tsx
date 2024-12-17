import React, { useContext } from "react";
import { OptionContext } from "context";
import { MySelectField, MyTextField } from "components";
import {
  decodeFiscalYearOptionsHandler,
  decodeSalaryTopicOptionsHandler,
} from "utils";

function EditBasicSalaryForm() {
  const {
    options: { salaryTopicOptions, fiscalYearOptions },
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
        <MySelectField
          isRequired
          name={"salary_topic_id"}
          label={"Salary Topic"}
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
