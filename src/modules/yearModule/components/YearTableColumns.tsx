import React, { useContext } from "react";
import { TableColumnInterface, YearInterface } from "interfaces";
import { useNavigate } from "react-router-dom";
import { MyMoreOptionButton } from "components";
import { PageLinks } from "routes";
import { YearContext } from "../context";
import { OptionContext } from "context";

function YearTableColumns(): TableColumnInterface<YearInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { deleteYearHandler, getYearsHandler },
  } = useContext(YearContext);
  const {
    optionObjects: { gradeOptionsObject },
  } = useContext(OptionContext);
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
        return (
          <div className={"flex items-center gap-2"}>{renderData?.name}</div>
        );
      },
    },
    {
      title: "Type",
      render(renderData) {
        return <span>{renderData?.year_type?.name}</span>;
      },
    },
    {
      title: "Associated Grade",
      render(renderData) {
        return <span>{gradeOptionsObject[renderData?.grade_id]?.name}</span>;
      },
    },
    {
      title: "Status",

      render(renderData) {
        const isActive = renderData?.status == 1;

        return (
          <div
            title={isActive ? "Active Year" : "In-active year"}
            className={`w-[10px] h-[10px] ${
              isActive ? "bg-green-500" : "bg-gray-100"
            }  rounded-full`}
          ></div>
        );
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
                  navigate(PageLinks.year.editYear(renderData?.id));
                },
              },
              {
                name: "Delete",
                handler() {
                  deleteYearHandler(renderData?.id, {
                    onSuccess(): any {
                      getYearsHandler();
                    },
                  });
                },
              },
            ]}
          />
        );
      },
    },
  ];
}

export default YearTableColumns;
