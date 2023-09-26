import React, { useContext } from "react";
import { OptionContext } from "context";
import { HealthOptionObj } from "utils";
import { FormWrapperComponent, NameValueComponent } from "components";

import { StaffContext } from "../context";

function AdditionalTab() {
  const {
    optionObjects: {
      informationOptionsObject,
      subjectOptionsObject,
      yearOptionsObject,
    },
  } = useContext(OptionContext);
  const { staffDetails } = useContext(StaffContext);
  return (
    <div className={"flex flex-col gap-3"}>
      <FormWrapperComponent title={"Professional Details"}>
        <div className={"flex flex-col gap-3"}>
          <div className={"grid grid-cols-3 gap-3 items-start"}>
            <NameValueComponent
              value={yearOptionsObject[staffDetails?.year_id]?.name || "-"}
              name={"Year"}
            />
            <NameValueComponent
              value={staffDetails?.appointed_date || "-"}
              name={"Appointed on"}
            />
            <NameValueComponent
              value={staffDetails?.promoted_on || "-"}
              name={"Promoted on"}
            />
            <NameValueComponent
              value={
                informationOptionsObject?.[staffDetails?.promotion_type]
                  ?.sub_category || "-"
              }
              name={"Promotion type"}
            />
            <NameValueComponent
              value={
                informationOptionsObject?.[staffDetails?.level_id]
                  ?.sub_category || "-"
              }
              name={"Level"}
            />{" "}
            <NameValueComponent
              value={
                informationOptionsObject?.[staffDetails?.rank_id]
                  ?.sub_category || "-"
              }
              name={"Rank"}
            />
            <NameValueComponent
              value={
                informationOptionsObject?.[staffDetails?.position_id]
                  ?.sub_category || "-"
              }
              name={"Position"}
            />
            <NameValueComponent
              value={
                informationOptionsObject?.[staffDetails?.previous_grade]
                  ?.sub_category || "-"
              }
              name={"Previous Grade"}
            />
            <NameValueComponent
              value={
                informationOptionsObject?.[staffDetails?.current_grade]
                  ?.sub_category || "-"
              }
              name={"Current Grade"}
            />
            <NameValueComponent
              value={
                subjectOptionsObject[staffDetails?.appointed_subject]?.name ||
                "-"
              }
              name={"Appointed Subject"}
            />
            <NameValueComponent
              value={
                subjectOptionsObject[staffDetails?.major_subject]?.name || "-"
              }
              name={"Major Subject"}
            />
          </div>
        </div>
      </FormWrapperComponent>

      <FormWrapperComponent title={"Health"}>
        <div className={"grid grid-cols-3 items-start"}>
          <div className={"flex flex-col gap-3"}>
            <NameValueComponent
              name={"Status"}
              value={HealthOptionObj?.[staffDetails?.status] || "-"}
            />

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

            <NameValueComponent
              name={"Notes"}
              value={staffDetails?.notes || "-"}
            />
          </div>
        </div>
      </FormWrapperComponent>
    </div>
  );
}

export default AdditionalTab;
