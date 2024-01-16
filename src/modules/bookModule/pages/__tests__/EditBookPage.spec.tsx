import React from "react";
import { describe, it } from "vitest";
import { render } from "utils/test-utils";

import { EditBookPage } from "../";
import { DataContext } from "../../context";

describe("<EditBookPage/>", () => {
  it("should render page", () => {
    const { container } = render(
      <DataContext.Provider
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
      </DataContext.Provider>
    );
    expect(container).toBeInTheDocument();
  });
});
