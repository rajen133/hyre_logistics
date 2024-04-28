import React from "react";
import { describe, it } from "vitest";
import { render } from "utils/test-utils";

import EditExamPage from "../EditExamPage";
import { DataContext } from "../../context";

describe("<EditExamPage/>", () => {
  it("should render create exam page", () => {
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
        <EditExamPage />
      </DataContext.Provider>,
    );
    expect(container).toBeInTheDocument();
  });
});
