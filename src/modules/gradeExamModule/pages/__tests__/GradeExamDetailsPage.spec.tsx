import React from "react";

import { render } from "utils/test-utils";

import { DataContext } from "../../context";

import GradeExamDetailsPage from "../GradeExamDetailsPage";

describe("Grade Exam Page", () => {
  it("should render the page ", async function () {
    render(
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
        <GradeExamDetailsPage />
      </DataContext.Provider>
    );
  });
});
