import React from "react";
import { SectionInterface, TableColumnInterface } from "interfaces";
import { MyButton } from "components";
import { PageLinks } from "routes";
import { useNavigate } from "react-router-dom";

function SectionTableColumns(): TableColumnInterface<SectionInterface>[] {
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
          <div className={"w-[120px]"}>
            <MyButton
              colorType={"danger"}
              size={"md"}
              isOutline
              name={"Assign Grade"}
              onClick={() =>
                navigate(PageLinks.section.assignGrade(renderData?.id))
              }
            />
          </div>
        );
      },
    },
  ];
}

export default SectionTableColumns;
