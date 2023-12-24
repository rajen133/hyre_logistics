import React from "react";
import { describe, it } from "vitest";
import { render } from "utils/test-utils";

import { DashboardPage } from "../";

describe("<DashboardPage/>", () => {
  it("should render page", () => {
    const { container } = render(<DashboardPage />);
    expect(container).toBeInTheDocument();
  });
});
