import React from "react";
import Loader from "./Loader";
import { render } from "utils/test-utils";

describe("Loader component", () => {
  it("should render loader component", function () {
    const { container } = render(<Loader />);
    expect(container).toBeInTheDocument();
  });
});
