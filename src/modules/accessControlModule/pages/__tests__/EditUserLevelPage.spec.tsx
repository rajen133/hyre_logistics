import React from "react";
import { describe, it } from "vitest";
import { render } from "utils/test-utils";

import EditUserLevelPage from "../EditUserLevelPage";
import { UserLevelDataContext } from "../../context";

describe("<EditUserLevelPage/>", () => {
  it("should render page", () => {
    const { container } = render(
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
        <EditUserLevelPage />
      </UserLevelDataContext.Provider>,
    );
    expect(container).toBeInTheDocument();
  });
});
