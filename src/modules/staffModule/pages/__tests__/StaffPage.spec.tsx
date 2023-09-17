import React from "react";

import { render } from "utils/test-utils";

import { StaffContext } from "../../context";

import StaffPage from "../StaffPage";

describe("Staff Page", () => {
  it("should render the page", async function () {
    render(
      <StaffContext.Provider
        value={{
          staffs: [],

          handlers: {
            getStaffsHandler(query?: any) {},
            editStaffHandler(values, actions, callback) {},
          },
          isLoading: false,
        }}
      >
        <StaffPage />
      </StaffContext.Provider>
    );
  });
});
