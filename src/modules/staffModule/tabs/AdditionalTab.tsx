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
              value={
                yearOptionsObject[staffDetails?.professional_details?.year_id]
                  ?.name || "-"
              }
              name={"Year"}
            />
            <NameValueComponent
              value={staffDetails?.professional_details?.appointed_date || "-"}
              name={"Appointed on"}
            />
            <NameValueComponent
              value={staffDetails?.professional_details?.promoted_on || "-"}
              name={"Promoted on"}
            />
            <NameValueComponent
              value={
                informationOptionsObject?.[
                  staffDetails?.professional_details?.promotion_type
                ]?.sub_category || "-"
              }
              name={"Promotion type"}
            />
            <NameValueComponent
              value={
                informationOptionsObject?.[
                  staffDetails?.professional_details?.level_id
                ]?.sub_category || "-"
              }
              name={"Level"}
            />{" "}
            <NameValueComponent
              value={
                informationOptionsObject?.[
                  staffDetails?.professional_details?.rank_id
                ]?.sub_category || "-"
              }
              name={"Rank"}
            />
            <NameValueComponent
              value={
                informationOptionsObject?.[
                  staffDetails?.professional_details?.position_id
                ]?.sub_category || "-"
              }
              name={"Position"}
            />
            <NameValueComponent
              value={
                informationOptionsObject?.[
                  staffDetails?.professional_details?.previous_grade
                ]?.sub_category || "-"
              }
              name={"Previous Grade"}
            />
            <NameValueComponent
              value={
                informationOptionsObject?.[
                  staffDetails?.professional_details?.current_grade
                ]?.sub_category || "-"
              }
              name={"Current Grade"}
            />
            <NameValueComponent
              value={
                subjectOptionsObject[
                  staffDetails?.professional_details?.appointed_subject
                ]?.name || "-"
              }
              name={"Appointed Subject"}
            />
            <NameValueComponent
              value={
                subjectOptionsObject[
                  staffDetails?.professional_details?.major_subject
                ]?.name || "-"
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
              value={
                typeof staffDetails?.status === "number"
                  ? HealthOptionObj?.[staffDetails?.status]
                  : "-"
              }
            />
            <NameValueComponent
              value={staffDetails?.disease || "-"}
              name={"Disease"}
            />
            <div className={"input_container"}>
              <span className={"font-semibold text-black text-[14px]"}>
                Medication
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
