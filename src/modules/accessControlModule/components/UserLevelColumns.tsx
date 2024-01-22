import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";

import { TableColumnInterface, UserLevelInterface } from "interfaces";
import { MyMoreOptionButton } from "components";
import { PageLinks } from "routes";

import { UserLevelDataContext } from "../context";

function UserLevelColumns(query): TableColumnInterface<UserLevelInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(UserLevelDataContext);

  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Level",
      render(renderData) {
        return <span>{renderData?.level}</span>;
      },
    },
    {
      title: "Priority",
      render(renderData) {
        return <span>{renderData?.priority}</span>;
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
                  navigate(PageLinks.userLevel.edit(renderData?.id));
                },
              },
              {
                name: "Delete",
                handler() {
                  deleteHandler(renderData?.id, {
                    onSuccess(): any {
                      getListsHandler(query);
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

export default UserLevelColumns;
