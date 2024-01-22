import React from "react";
import { render, screen } from "utils/test-utils";
import TopNavComponent from "../TopNavComponent";
import user from "@testing-library/user-event";
import { waitFor } from "@testing-library/react";
import { AppContext } from "../../../context";

describe("<TopNavComponent/>", function () {
  test("should render TopNavComponent", () => {
    const { container } = render(<TopNavComponent />);
    expect(container).toBeInTheDocument();
  });
  test("should render title", () => {
    render(<TopNavComponent title={"Dashboard"} />);
    expect(screen?.getByText("Dashboard")).toBeInTheDocument();
  });
  test("should render breadcrumb", async () => {
    user.setup();
    render(
      <TopNavComponent
        breadcrumb={[
          {
            path: "/dashboard",
            name: "Dashboard",
          },
        ]}
      />,
    );
    const linkEl = screen?.getByText("Dashboard");
    expect(linkEl).toBeInTheDocument();
    await user.click(linkEl);
    await waitFor(() => expect(window.location.href).toContain("/dashboard"));
  });
  test("should render profile Image", async () => {
    render(
      <AppContext.Provider
        value={{ state: { profileDetails: { image: "/hero" } } }}
      >
        <TopNavComponent />
      </AppContext.Provider>,
    );
    expect(screen.getByAltText("profile")).toBeInTheDocument();
  });
  test("should render first name", async () => {
    render(
      <AppContext.Provider
        value={{ state: { profileDetails: { image: null, name: "Bibek" } } }}
      >
        <TopNavComponent />
      </AppContext.Provider>,
    );
    expect(screen.getByText("B")).toBeInTheDocument();
  });
  // test("should render notification", async () => {
  //   render(<TopNavComponent />);
  //   expect(screen.getByTestId("topNav-notification")).toBeInTheDocument();
  // });
});
