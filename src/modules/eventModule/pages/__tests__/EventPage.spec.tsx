import React from "react";
import { describe, it } from "vitest";
import { render } from "utils/test-utils";

import EventPage from "../EventPage";

describe("<EventPage/>", () => {
  it("should render page", () => {
    const { container } = render(<EventPage />);
    expect(container).toBeInTheDocument();
  });
});
