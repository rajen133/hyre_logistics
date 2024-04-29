import React from "react";
import { describe, it } from "vitest";
import { render } from "utils/test-utils";

import EditExamTypePage from "../EditExamTypePage";
import { DataContext } from "../../context";

describe("<EditExamTypePage/>", () => {
  it("should render create year page", () => {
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
        <EditExamTypePage />
      </DataContext.Provider>,
    );
    expect(container).toBeInTheDocument();
  });
});
