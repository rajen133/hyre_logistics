import React, { useContext } from "react";
import { StudentContext } from "../context";
import { FormWrapperComponent, NameValueComponent } from "components";
import { HealthOptionObj } from "utils";

function AdditionalTab() {
  const { studentDetails } = useContext(StudentContext);
  return (
    <div>
      <FormWrapperComponent title={"Health"}>
        <div className={"grid grid-cols-3"}>
          <div className={"flex flex-col gap-5"}>
            <NameValueComponent
              name={"Status"}
              value={HealthOptionObj[studentDetails?.status] || "-"}
            />
            <div className={"input_container"}>
              <span className={"font-semibold text-black text-[14px]"}>
                Diseases
              </span>
              <ul>
                {studentDetails?.disease?.map((e, key) => {
                  return <li key={key}>{e}</li>;
                })}
              </ul>
            </div>
            <div className={"input_container"}>
              <span className={"font-semibold text-black text-[14px]"}>
                Medications
              </span>
              <ul>
                {studentDetails?.medications?.map((e, key) => {
                  return <li key={key}>{e}</li>;
                })}
              </ul>
            </div>
            <NameValueComponent
              name={"Notes"}
              value={studentDetails?.notes || "-"}
            />
          </div>
        </div>
      </FormWrapperComponent>
    </div>
  );
}

export default AdditionalTab;
