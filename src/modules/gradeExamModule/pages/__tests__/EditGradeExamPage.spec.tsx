import React from "react";
import { describe, it } from "vitest";
import { render } from "utils/test-utils";

import EditGradeExamPage from "../EditGradeExamPage";
import { DataContext } from "../../context";

describe("<EditGradeExamPage/>", () => {
  it("should render create page", () => {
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
        <EditGradeExamPage />
      </DataContext.Provider>,
    );
    expect(container).toBeInTheDocument();
  });
});
