import React from "react";
import { describe, it } from "vitest";
import { render } from "utils/test-utils";

import { EditSMSPage } from "../";

describe("<EditSMSPage/>", () => {
  it("should render page", () => {
    const { container } = render(<EditSMSPage />);
    expect(container).toBeInTheDocument();
  });
});
