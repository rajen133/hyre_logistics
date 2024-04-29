import React from "react";
import { describe, it } from "vitest";
import { render } from "utils/test-utils";

import SMSPage from "../SMSPage";

describe("<SMSPage/>", () => {
  it("should render page", () => {
    const { container } = render(<SMSPage />);
    expect(container).toBeInTheDocument();
  });
});
