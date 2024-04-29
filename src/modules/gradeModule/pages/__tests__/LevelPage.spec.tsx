import React from "react";

import { render } from "utils/test-utils";

import LevelPage from "../LevelPage";
import { LevelContext } from "../../context";

describe("LevelPage", () => {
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
        <LevelPage />
      </LevelContext.Provider>,
    );
  });
});
