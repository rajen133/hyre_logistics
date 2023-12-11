import React from "react";
import { describe, it } from "vitest";
import { render } from "utils/test-utils";

import { EditResultPage } from "../";
import { DataContext } from "../../context";

describe("<EditQuestionCategoryPage/>", () => {
  it("should render edit page", () => {
    const { container } = render(
      <DataContext.Provider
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
      </DataContext.Provider>
    );
    expect(container).toBeInTheDocument();
  });
});
