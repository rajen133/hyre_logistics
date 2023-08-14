import React from "react";
import {
  GradeInterface,
  QueryStringEnum,
  TableColumnInterface,
} from "interfaces";
import { MyButton } from "components";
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
      title: "",
      render(renderData) {
        return (
          <div className={"flex items-center gap-2"}>
            <MyButton
              isOutline
              name={"Assign Subject"}
              size={"md"}
              onClick={() =>
                navigate({
                  pathname: PageLinks.grade.assignSubject,
                  search: `${QueryStringEnum.GRADE_ID}=${renderData?.id}`,
                })
              }
            />
            <MyButton
                colorType={"danger"}
                size={"md"}
                isOutline
                name={"Assign Section"}
                onClick={() =>
                    navigate(PageLinks.grade.assignSection(renderData?.id))
                }
            />
          </div>
        );
      },
    },
  ];
}

export default GradeTableColumns;
