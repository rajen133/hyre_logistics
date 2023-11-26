import React from "react";
import { describe, it } from "vitest";
import { render } from "utils/test-utils";

import { EditAttendancePage } from "../";
import { DataContext } from "../../context";

describe("<EditAttendancePage/>", () => {
  it("should render create page", () => {
    const { container } = render(
      <DataContext.Provider
        value={{
          details: [],
          isDetailsLoading: false,
          students: [],
          handlers: {
            getDetailsHandler(query) {},
            editDetailsHandler(values, actions, callback) {},
          },
        }}
      >
        <EditAttendancePage />
      </DataContext.Provider>
    );
    expect(container).toBeInTheDocument();
  });
});
