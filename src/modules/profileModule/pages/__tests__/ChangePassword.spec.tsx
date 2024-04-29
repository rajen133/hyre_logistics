import React from "react";
import { describe, it } from "vitest";
import ChangePasswordPage from "../ChangePasswordPage";
import { render } from "utils/test-utils";

describe("<ChangePasswordPage/>", () => {
  it("should render login page", () => {
    const { container } = render(<ChangePasswordPage />);
    expect(container).toBeInTheDocument();
  });
});
