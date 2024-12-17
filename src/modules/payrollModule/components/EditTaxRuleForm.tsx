import React, { useContext } from "react";
import { IconTypeEnum } from "interfaces";
import { OptionContext } from "context";
import { MyCheckInput, MySelectField, MyTextField } from "components";
import { capitalizeAfterSpace, decodeFiscalYearOptionsHandler } from "utils";

function EditBasicSalaryForm() {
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
      <div className={"grid grid-cols-2 gap-2 items-start"}>
        {[
          { label: "Tax Slab", name: "tax_slab", placeholder: "Eg: 0.0" },
          { label: "Min Amount", name: "min_amount", placeholder: "Eg: 0.0" },
          { label: "Max Amount", name: "max_amount", placeholder: "Eg: 0.0" },
          { label: "Base Amount", name: "base_amount", placeholder: "Eg: 0.0" },
          {
            label: "Tax Percentage (%)",
            name: "tax_percentage",
            placeholder: "Eg: 0.0",
          },
        ].map((e, key) => {
          return (
            <MyTextField
              type={"number"}
              placeholder={e?.placeholder}
              key={key}
              isRequired
              name={e?.name}
              label={e?.label}
            />
          );
        })}
      </div>
      <div className={"flex items-center gap-5"}>
        <span className={"input_label"}>Marital Status: </span>
        <div className={"flex items-center gap-2"}>
          {["married", "unmarried"].map((e, key) => {
            return (
              <MyCheckInput
                label={capitalizeAfterSpace(e)}
                name={"marital_status"}
                iconType={IconTypeEnum.RADIO}
                key={key}
                defaultValue={e}
                valueTypeBoolean
              />
            );
          })}
        </div>
      </div>
    </>
  );
}

export default EditBasicSalaryForm;
