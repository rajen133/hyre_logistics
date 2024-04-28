import React from "react";
import { describe, it } from "vitest";
import { render } from "utils/test-utils";

import EditEventPage from "../EditEventPage";

describe("<EditAssignmentPage/>", () => {
  it("should render page", () => {
    const { container } = render(<EditEventPage />);
    expect(container).toBeInTheDocument();
  });
});
