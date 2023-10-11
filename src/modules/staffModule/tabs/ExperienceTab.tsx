import React, { useContext } from "react";

import { OptionContext } from "context";
import { FormWrapperComponent, TableComponent } from "components";
import {
  StaffProfessionalExperienceInterface,
  TableColumnInterface,
} from "interfaces";
import { StaffContext } from "../context";

function ExperienceTab() {
  const { staffDetails } = useContext(StaffContext);
  const {
    optionObjects: { informationOptionsObject },
  } = useContext(OptionContext);
  function ExperienceTable(): TableColumnInterface<StaffProfessionalExperienceInterface>[] {
    return [
      {
        title: "S.N",
        render(renderData, key) {
          return <span>{key + 1}.</span>;
        },
      },
      {
        title: "Organization",
        render(renderData) {
          return <span>{renderData?.organization}</span>;
        },
      },
      {
        title: "Level",
        render(renderData) {
          return (
            <span>
              {informationOptionsObject[renderData?.level_id]?.sub_category}
            </span>
          );
        },
      },
      {
        title: "Rank",
        render(renderData) {
          return (
            <span>
              {informationOptionsObject[renderData?.rank_id]?.sub_category}
            </span>
          );
        },
      },
      {
        title: "Position",
        render(renderData) {
          return (
            <span>
              {informationOptionsObject[renderData?.position_id]?.sub_category}
            </span>
          );
        },
      },
      {
        title: "From",
        render(renderData) {
          return <span>{renderData?.from}</span>;
        },
      },
      {
        title: "To",
        render(renderData) {
          return <span>{renderData?.to}</span>;
        },
      },
    ];
  }

  return (
    <div className={"flex flex-col gap-5"}>
      <FormWrapperComponent title={"Professional Experience"}>
        <TableComponent
          column={ExperienceTable()}
          dataSource={staffDetails?.professional_experiences}
        />
      </FormWrapperComponent>
    </div>
  );
}

export default ExperienceTab;
