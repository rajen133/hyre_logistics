import React from "react";
import { describe, it } from "vitest";
import EditGradePage from "../EditGradePage";
import { render } from "utils/test-utils";

describe("<EditGradePage/>", () => {
  it("should render Create Grade Page", () => {
    const { container } = render(<EditGradePage />);
    expect(container).toBeInTheDocument();
  });
});
