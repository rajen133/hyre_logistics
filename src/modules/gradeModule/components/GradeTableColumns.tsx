import React from "react";
import { GradeInterface, TableColumnInterface } from "interfaces";
import { useNavigate } from "react-router-dom";
import { MyButton } from "components";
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
      title: "Code",
      render(renderData) {
        return <span>{renderData?.code}</span>;
      },
    },
    {
      title: "",
      render(renderData) {
        return (
          <div className={"w-[120px]"}>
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
