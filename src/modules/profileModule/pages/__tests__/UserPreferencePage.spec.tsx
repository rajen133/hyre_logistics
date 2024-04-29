import React from "react";
import { describe, it } from "vitest";
import { render } from "utils/test-utils";

import UserPreferencePage from "../UserPreferencePage";

describe("<UserPreferencePage/>", () => {
  it("should render page", () => {
    const { container } = render(<UserPreferencePage />);
    expect(container).toBeInTheDocument();
  });
});
