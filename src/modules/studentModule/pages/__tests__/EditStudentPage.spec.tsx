import React from "react";
import { EditStudentPage } from "../";
import { render, screen } from "utils/test-utils";
import user from "@testing-library/user-event";
describe("<EditStudentPage/>", () => {
  it("should render Create Section Page", () => {
    const { container } = render(<EditStudentPage />);
    expect(container).toBeInTheDocument();
  });

  it("should render form inputs", async () => {
    render(<EditStudentPage />);
    const NextButton = screen.getByText("Next");
    await user.click(NextButton);
    await user.click(NextButton);
    await user.click(NextButton);
    await user.click(NextButton);
  });
});
