import React from "react";

import { render } from "utils/test-utils";

import { DataContext } from "../../context";

import ExamSchedulePage from "../ExamSchedulePage";

describe("Exam Schedule Page", () => {
  it("should render the page ", async function () {
    render(
      <DataContext.Provider
        value={{
          lists: [],
          isLoading: false,
          handlers: {
            getListsHandler(query) {},
          },
        }}
      >
        <ExamSchedulePage />
      </DataContext.Provider>,
    );
  });
});
