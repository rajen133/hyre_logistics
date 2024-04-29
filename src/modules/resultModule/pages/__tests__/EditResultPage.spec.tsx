import React from "react";
import { describe, it } from "vitest";
import { render } from "utils/test-utils";

import EditResultPage from "../EditResultPage";
import { ResultDataContext } from "../../context";

describe("<EditQuestionCategoryPage/>", () => {
  it("should render edit page", () => {
    const { container } = render(
      <ResultDataContext.Provider
        value={{
          lists: [],
          examRoutine: undefined,
          isLoading: false,
          students: [],
          isDetailsLoading: false,
          handlers: {
            getListsHandler() {},
            getDetailsHandler(query) {},
            editDetailsHandler(values, actions, callback) {},
          },
        }}
      >
        <EditResultPage />
      </ResultDataContext.Provider>,
    );
    expect(container).toBeInTheDocument();
  });
});
