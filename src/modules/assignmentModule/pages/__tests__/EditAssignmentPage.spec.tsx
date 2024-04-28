import React from "react";
import { describe, it } from "vitest";
import { render } from "utils/test-utils";

import EditAssignmentPage from "../EditAssignmentPage";

describe("<EditAssignmentPage/>", () => {
  it("should render page", () => {
    const { container } = render(<EditAssignmentPage />);
    expect(container).toBeInTheDocument();
  });
});
