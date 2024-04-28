import React from "react";
import { describe, it } from "vitest";
import { render } from "utils/test-utils";

import EditBookPage from "../EditBookPage";
import { RoomDataContext } from "../../context";

describe("<EditBookPage/>", () => {
  it("should render page", () => {
    const { container } = render(
      <RoomDataContext.Provider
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
        <EditBookPage />
      </RoomDataContext.Provider>,
    );
    expect(container).toBeInTheDocument();
  });
});
