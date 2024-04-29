import React from "react";

import { render } from "utils/test-utils";

import EditLevelPage from "../EditLevelPage";
import { LevelContext } from "../../context";

describe("EditLevelPage", () => {
  it("should render page", async function () {
    render(
      <LevelContext.Provider
        value={{
          details: null,
          lists: [],
          isLoading: false,
          isDetailsLoading: false,
          handlers: {
            deleteHandler(itemID: string, callback) {},
            getDetailsHandler(itemId?: string) {},
            getListsHandler(query?: any) {},
            editDetailsHandler(values, actions, callback) {},
          },
        }}
      >
        <EditLevelPage />
      </LevelContext.Provider>,
    );
  });
});
