import React from "react";

import { render } from "utils/test-utils";

import { UserLevelDataContext } from "../../context";

import UserLevelPage from "../UserLevelPage";

describe("<UserLevelPage/>", () => {
  it("should render the page ", async function () {
    render(
      <UserLevelDataContext.Provider
        value={{
          lists: [],
          isDetailsLoading: false,
          isLoading: false,
          details: null,
          handlers: {
            editDetailsHandler(values, actions, callback) {},
            getDetailsHandler(itemId) {},
            getListsHandler() {},
            deleteHandler(itemID, callback) {},
          },
        }}
      >
        <UserLevelPage />
      </UserLevelDataContext.Provider>
    );
  });
});
