import React, { useContext } from "react";
import { FormWrapperComponent, TableComponent } from "components";
import {
  StaffQualificationsInterface,
  StaffTrainingInterface,
  TableColumnInterface,
} from "interfaces";

import { StaffContext } from "../context";
import { OptionContext } from "../../../context";

function QualificationTab() {
  const { staffDetails } = useContext(StaffContext);

  const {
    optionObjects: { informationOptionsObject, subjectOptionsObject },
  } = useContext(OptionContext);
  function QualificationTable(): TableColumnInterface<StaffQualificationsInterface>[] {
    return [
      {
        title: "#",
        render(renderData, key) {
          return <span>{key + 1}.</span>;
        },
      },
      {
        title: "Qualification",
        render(renderData, key) {
          return (
            <span>
              {
                informationOptionsObject[renderData?.qualification]
                  ?.sub_category
              }
            </span>
          );
        },
      },
      {
        title: "University/Board",
        render(renderData, key) {
          return <span>{renderData?.university_or_board}</span>;
        },
      },
      {
        title: "Passed Year",
        render(renderData, key) {
          return <span>{renderData?.passed_year}</span>;
        },
      },
      {
        title: "Stream",
        render(renderData, key) {
          return (
            <span>
              {informationOptionsObject[renderData?.stream]?.sub_category}
            </span>
          );
        },
      },
      {
        title: "Division",
        render(renderData, key) {
          return <span>{renderData?.division}</span>;
        },
      },
    ];
  }
  function TrainingTable(): TableColumnInterface<StaffTrainingInterface>[] {
    return [
      {
        title: "#",
        render(renderData, key) {
          return <span>{key + 1}.</span>;
        },
      },
      {
        title: "Training Type",
        render(renderData, key) {
          return (
            <span>
              {
                informationOptionsObject[renderData?.training_type]
                  ?.sub_category
              }
            </span>
          );
        },
      },
      {
        title: "Year",
        render(renderData, key) {
          return <span>{renderData?.training_year}</span>;
        },
      },
      {
        title: "Subject",
        render(renderData, key) {
          return (
            <span>{subjectOptionsObject[renderData?.subject_id]?.name}</span>
          );
        },
      },
      {
        title: "Duration",
        render(renderData, key) {
          return <span>{renderData?.duration}</span>;
        },
      },
      {
        title: "From",
        render(renderData, key) {
          return <span>{renderData?.from}</span>;
        },
      },
      {
        title: "To",
        render(renderData, key) {
          return <span>{renderData?.to}</span>;
        },
      },
    ];
  }

  return (
    <div className={"flex flex-col gap-5"}>
      <FormWrapperComponent title={"Qualifications"}>
        <TableComponent
          column={QualificationTable()}
          dataSource={staffDetails?.academic_details || []}
        />
      </FormWrapperComponent>
      <FormWrapperComponent title={"Trainings"}>
        <TableComponent
          column={TrainingTable()}
          dataSource={staffDetails?.training_details}
        />
      </FormWrapperComponent>
    </div>
  );
}

export default QualificationTab;
