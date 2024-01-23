import React, { useContext } from "react";

import { useNavigate } from "react-router-dom";

import { LevelInterface, TableColumnInterface } from "interfaces";
import { MyMoreOptionButton } from "components";
import { PageLinks } from "routes";
import { OptionContext } from "context";

import { LevelContext } from "../context";

function LevelTableColumns(): TableColumnInterface<LevelInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(LevelContext);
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
        return <span>{renderData?.name}</span>;
      },
    },
    {
      title: "Grades",
      render(renderData) {
        return (
          <span>
            {Array.isArray(renderData?.grades) && renderData?.grades?.length > 0
              ? renderData?.grades
                  ?.map((e) => gradeOptionsObject?.[e]?.name || "")
                  ?.join(", ")
              : ""}
          </span>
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
                  navigate(PageLinks.gradeLevel.edit(renderData?.id));
                },
              },
              {
                name: "Delete",
                handler() {
                  deleteHandler(renderData?.id, {
                    onSuccess(payload?: any): any {
                      getListsHandler();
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

export default LevelTableColumns;
