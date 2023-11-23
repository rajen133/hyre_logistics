import React from "react";

import { render } from "utils/test-utils";

import { DataContext } from "../../context";

import { QuestionCategoryPage } from "../index";

describe("Question Category Page", () => {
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
        <QuestionCategoryPage />
      </DataContext.Provider>
    );
  });
});
