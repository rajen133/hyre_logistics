import React from "react";
import {
  GradeInterface,
  QueryStringEnum,
  TableColumnInterface,
} from "interfaces";
import { MyButton, MyMoreOptionButton } from "components";
import { useNavigate } from "react-router-dom";
import { PageLinks } from "routes";

function GradeTableColumns(): TableColumnInterface<GradeInterface>[] {
  const navigate = useNavigate();
  return [
    {
      title: "#",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Name",
      render(renderData) {
        return <span>{renderData?.name}</span>;
      },
    },
    {
      title: "Code",
      render(renderData) {
        return <span>{renderData?.code}</span>;
      },
    },
    {
      title: "Action",
      render(renderData) {
        return (
          <MyMoreOptionButton
            options={[
              {
                name: "Edit",
                handler() {
                  navigate(PageLinks.grade.editGrade(renderData?.id));
                },
              },
              {
                name: "Assign Subject",
                handler() {
                  navigate({
                    pathname: PageLinks.grade.assignSubject,
                    search: `${QueryStringEnum.GRADE_ID}=${renderData?.id}`,
                  });
                },
              },
              {
                name: "Assign Section",
                handler() {
                  navigate(PageLinks.grade.assignSection(renderData?.id));
                },
              },
            ]}
          />
        );
      },
    },
  ];
}

export default GradeTableColumns;
