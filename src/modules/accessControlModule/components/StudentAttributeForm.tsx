import React, { useContext } from "react";
import { MyCheckInput } from "components";

import { AttributeContext } from "../context";
import { capitalizeAfterSpace } from "utils";
import { useFormikContext } from "formik";

function StudentAttributeForm() {
  const { attributes } = useContext(AttributeContext);
  const { values } = useFormikContext();
  console.log(values);
  return (
    <div className={"flex flex-col gap-5"}>
      {Object.keys(attributes).map((e, key) => {
        return (
          <div key={key} className={"flex flex-col gap-3"}>
            <span className={"text-[18px] font-bold"}>
              {capitalizeAfterSpace(e)}
            </span>
            <div className={"grid grid-cols-3 gap-2"}>
              {attributes[e]?.map((_e, index) => {
                return (
                  <MyCheckInput
                    defaultValue={_e?.value}
                    inputSize={"sm"}
                    key={index}
                    name={e}
                    label={_e?.label}
                  />
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default StudentAttributeForm;
