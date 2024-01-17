import React from "react";

import { render } from "utils/test-utils";

import { RoomDataContext } from "../../context";

import BookPage from "../BookPage";

describe("Book Page", () => {
  it("should render the page ", async function () {
    render(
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
        <BookPage />
      </RoomDataContext.Provider>
    );
  });
});
