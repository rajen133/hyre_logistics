import React, { useContext } from "react";
import { TableColumnInterface, YearInterface } from "interfaces";
import { useNavigate } from "react-router-dom";
import { MyMoreOptionButton } from "../../../components";
import { PageLinks } from "../../../routes";
import { YearContext } from "../context";

function YearTableColumns(): TableColumnInterface<YearInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { deleteYearHandler, getYearsHandler },
  } = useContext(YearContext);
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
        return <span>{renderData?.name}</span>;
      },
    },
    {
      title: "Type",
      render(renderData) {
        return <span>{renderData?.year_type?.name}</span>;
      },
    },
    {
      title: "Associated Class",
      render(renderData) {
        return <span>{renderData?.grade_id}</span>;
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
