import React from "react";
import Layout from "./index";
import { render, screen } from "../utils/test-utils";
import { AppContext } from "../context";

describe("<Layout/>", () => {
  test("should render layout", () => {
    const { container } = render(<Layout />);
    expect(container).toBeInTheDocument();
  });
  test("should render children", () => {
    render(
      <Layout>
        <div data-testid={"childTestID"}></div>
      </Layout>
    );
    const childEl = screen.getByTestId("childTestID");
    expect(childEl).toBeInTheDocument();
  });
  test("should hide <SideNavComponent/> if not isAuthenticated", async () => {
    render(
      <AppContext.Provider value={{ state: { isAuthenticated: false } }}>
        <Layout />
      </AppContext.Provider>
    );
    const sideNav = await screen.queryByTestId("sideNav-tId");

    expect(sideNav).not.toBeInTheDocument();
  });
  test("should show <SideNavComponent/> if  isAuthenticated", async () => {
    render(
      <AppContext.Provider value={{ state: { isAuthenticated: true } }}>
        <Layout />
      </AppContext.Provider>
    );
    const sideNav = await screen.queryByTestId("sideNav-tId");

    expect(sideNav).toBeInTheDocument();
  });
});
