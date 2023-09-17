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
            <NameValueComponent
              name={"Disease"}
              value={studentDetails?.disease || "-"}
            />
            <NameValueComponent
              name={"Medications"}
              value={studentDetails?.medications || "-"}
            />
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
