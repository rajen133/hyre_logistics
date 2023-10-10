import React, { useContext } from "react";
import { HealthOptionObj } from "utils";
import { FormWrapperComponent, NameValueComponent } from "components";

import { StaffContext } from "../context";

function HealthTab() {
  const { staffDetails } = useContext(StaffContext);
  return (
    <FormWrapperComponent title={"Health"}>
      <div className={"grid grid-cols-3 items-start"}>
        <div className={"flex flex-col gap-3"}>
          <NameValueComponent
            name={"Status"}
            value={HealthOptionObj?.[staffDetails?.status] || "-"}
          />
          {staffDetails?.disease?.length > 0 && (
            <div className={"input_container"}>
              <span className={"font-semibold text-black text-[14px]"}>
                Diseases
              </span>
              <ul>
                {staffDetails?.disease?.map((e, key) => {
                  return <li key={key}>{e}</li>;
                })}
              </ul>
            </div>
          )}
          {staffDetails?.medications?.length > 0 && (
            <div className={"input_container"}>
              <span className={"font-semibold text-black text-[14px]"}>
                Medications
              </span>
              <ul>
                {staffDetails?.medications?.map((e, key) => {
                  return <li key={key}>{e}</li>;
                })}
              </ul>
            </div>
          )}

          <NameValueComponent
            name={"Notes"}
            value={staffDetails?.notes || "-"}
          />
        </div>
      </div>
    </FormWrapperComponent>
  );
}

export default HealthTab;
