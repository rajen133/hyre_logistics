import React, { useContext } from "react";
import { StudentContext } from "../context";
import { TableComponent } from "components";
import { StudentFamilyInterface, TableColumnInterface } from "interfaces";
import { OptionContext } from "context";

function FamilyTab() {
  const { studentDetails } = useContext(StudentContext);
  const {
    optionObjects: { informationOptionsObject },
  } = useContext(OptionContext);

  function FamilyColumn(): TableColumnInterface<StudentFamilyInterface>[] {
    return [
      {
        title: "S.N",
        render(renderData, key) {
          return <span>{key + 1}.</span>;
        },
      },
      {
        title: "Name",
        render(renderData) {
          return <>{renderData?.name}</>;
        },
      },
      {
        title: "Relationship",
        render(renderData) {
          return (
            <>
              {informationOptionsObject[renderData?.relationship]
                ?.sub_category || "-"}
            </>
          );
        },
      },
      {
        title: "Contact number",
        render(renderData) {
          return <>{renderData?.contact_no}</>;
        },
      },
      {
        title: "Email",
        render(renderData) {
          return <>{renderData?.email || "-"}</>;
        },
      },
      {
        title: "Occupation",
        render(renderData) {
          return <>{renderData?.occupation?.position || "-"}</>;
        },
      },
    ];
  }

  return (
    <TableComponent
      dataSource={studentDetails?.families}
      column={FamilyColumn()}
    />
  );
}

export default FamilyTab;
