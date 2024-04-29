import React from "react";
import { screen } from "@testing-library/react";

import NameValueComponent from "../NameValueComponent";
import { render } from "utils/test-utils";

describe("<NameValueComponent/>", () => {
  it("should render name value component", () => {
    render(<NameValueComponent value={"value"} name={"Name"} />);
    expect(screen.getByText("value")).toBeInTheDocument();
    expect(screen.getByText("Name")).toBeInTheDocument();
  });
  it("should render loading ", () => {
    render(
      <NameValueComponent value={"value"} isLoading={true} name={"Name"} />,
    );
    expect(screen.getByTestId("name-value-loading")).toBeInTheDocument();
  });
});
