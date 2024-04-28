import React from "react";
import { describe, it } from "vitest";
import { render } from "utils/test-utils";

import EditNoticePage from "../EditNoticePage";

describe("<EditNoticePage/>", () => {
  it("should render page", () => {
    const { container } = render(<EditNoticePage />);
    expect(container).toBeInTheDocument();
  });
});
