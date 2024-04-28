import React from "react";
import { render, screen } from "utils/test-utils";
import TopNavComponent from "../TopNavComponent";

describe("<TopNavComponent/>", function () {
  test("should render TopNavComponent", () => {
    const { container } = render(<TopNavComponent />);
    expect(container).toBeInTheDocument();
  });
});
