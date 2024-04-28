import React from "react";
import { describe, it } from "vitest";
import { render } from "utils/test-utils";

import EditAttendancePage from "../EditAttendancePage";
import { AttendanceDataContext } from "../../context";

describe("<EditAttendancePage/>", () => {
  it("should render create page", () => {
    const { container } = render(
      <AttendanceDataContext.Provider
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
      </AttendanceDataContext.Provider>,
    );
    expect(container).toBeInTheDocument();
  });
});
