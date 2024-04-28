import React from "react";
import { describe, it } from "vitest";
import { render } from "utils/test-utils";

import AssignmentPage from "../AssignmentPage";

describe("<AssignmentPage/>", () => {
  it("should render page", () => {
    const { container } = render(<AssignmentPage />);
    expect(container).toBeInTheDocument();
  });
});
