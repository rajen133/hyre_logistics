import React from "react";
import { describe, it } from "vitest";
import { render } from "utils/test-utils";

import NoticePage from "../NoticePage";

describe("<NoticePage/>", () => {
  it("should render page", () => {
    const { container } = render(<NoticePage />);
    expect(container).toBeInTheDocument();
  });
});
