import React from "react";

import { render } from "utils/test-utils";

import StreamPage from "../StreamPage";
import { StreamContext } from "../../context";

describe("StreamPage", () => {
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
        <StreamPage />
      </StreamContext.Provider>,
    );
  });
});
