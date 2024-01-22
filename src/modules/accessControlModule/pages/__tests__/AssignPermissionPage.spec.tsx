import React from "react";

import { render } from "utils/test-utils";

import { UserLevelDataContext } from "../../context";

import AssignPermissionPage from "../AssignPermissionPage";

describe("<AssignPermissionPage/>", () => {
  it("should render the page ", async function () {
    render(
      <UserLevelDataContext.Provider
        value={{
          lists: [],
          isDetailsLoading: false,
          isLoading: false,
          details: null,
          getPermissionHandler: async (): Promise<any> => {
            return [];
          },
          setPermissionDetailsHandler(values, callback) {},
          handlers: {
            editDetailsHandler(values, actions, callback) {},
            getDetailsHandler(itemId) {},
            getListsHandler() {},
            deleteHandler(itemID, callback) {},
          },
        }}
      >
        <AssignPermissionPage />
      </UserLevelDataContext.Provider>
    );
  });
});
