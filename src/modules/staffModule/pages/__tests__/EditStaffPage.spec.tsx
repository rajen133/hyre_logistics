import React from "react";
import EditStaffPage from "../EditStaffPage";
import { render } from "utils/test-utils";
describe("<EditStudentPage/>", () => {
  it("should render Create Section Page", () => {
    const { container } = render(<EditStaffPage />);
    expect(container).toBeInTheDocument();
  });
});
