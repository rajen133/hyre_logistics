import React from "react";
import { render, screen } from "utils/test-utils";
import PageTemplate from "./PageTemplate";
import { AppContext } from "../context";
import { string } from "yup";

describe("<PageTemplate/>", () => {
  test("should render PageTemplate", () => {
    const { container } = render(<PageTemplate title={""} breadcrumb={[]} />);
    expect(container).toBeInTheDocument();
  });
  test("should render TopNavComponent if authenticated", () => {
    render(
      <AppContext.Provider
        value={{
          state: { isAuthenticated: true },
          handlers: {
            setPageErrorHandler(flag: boolean, message?: string): any {},
            loginHandler(token: string): any {},
          },
        }}
      >
        <PageTemplate title={"Dashboard"} breadcrumb={[]} />
      </AppContext.Provider>,
    );
    expect(screen.getByText("Dashboard")).toBeInTheDocument();
  });
  test("should render floating log button if isFloatingLogButton true", () => {
    render(
      <PageTemplate isFloatingLogButton title={"Dashboard"} breadcrumb={[]} />,
    );
    expect(screen.getByTestId("changeLog-button-float")).toBeInTheDocument();
  });
  test("should render child component", () => {
    render(
      <PageTemplate title={"Dashboard"} breadcrumb={[]}>
        <div>
          <span>Testing Page</span>
        </div>
      </PageTemplate>,
    );
    expect(screen.getByText("Testing Page")).toBeInTheDocument();
  });
  //
});
