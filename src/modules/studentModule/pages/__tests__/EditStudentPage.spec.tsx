import React from "react";
import { EditStudentPage } from "../";
import { render } from "utils/test-utils";

describe("<EditStudentPage/>", () => {
  it("should render Create Section Page", () => {
    const { container } = render(<EditStudentPage />);
    expect(container).toBeInTheDocument();
  });
});
