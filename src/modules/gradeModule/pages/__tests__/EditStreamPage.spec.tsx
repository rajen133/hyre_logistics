import React from "react";

import { render } from "utils/test-utils";

import EditStreamPage from "../EditStreamPage";
import { StreamContext } from "../../context";

describe("EditStreamPage", () => {
  it("should render page", async function () {
    render(
      <StreamContext.Provider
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
        <EditStreamPage />
      </StreamContext.Provider>,
    );
  });
});
