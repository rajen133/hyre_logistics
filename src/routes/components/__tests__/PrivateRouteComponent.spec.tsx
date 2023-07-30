import React from "react";
import { render } from "utils/test-utils";
import { AppContext } from "context";
import { MemoryRouter } from "react-router";
import { screen, waitFor } from "@testing-library/react";
import { PageLinks } from "routes";
import { PrivateRouteComponent } from "../index";
describe("PrivateRouteComponent", () => {
  it("should show loader if loading", async () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <AppContext.Provider
          value={{
            state: { isAuthLoading: true },
          }}
        >
          <PrivateRouteComponent />
        </AppContext.Provider>
      </MemoryRouter>
    );
    const loading = screen.getByAltText("logo");
    expect(loading).toBeInTheDocument();
  });
  it("should render component", async () => {
    const { container } = render(
      <MemoryRouter initialEntries={["/"]}>
        <AppContext.Provider
          value={{
            state: { isAuthenticated: true },
          }}
        >
          <PrivateRouteComponent />
        </AppContext.Provider>
      </MemoryRouter>
    );
    expect(container).toBeInTheDocument();
  });
  it("should redirect to login page if !isAuthenticated", async () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <AppContext.Provider
          value={{
            state: { isAuthenticated: false },
          }}
        >
          <PrivateRouteComponent />
        </AppContext.Provider>
      </MemoryRouter>
    );
    await waitFor(() =>
      expect(window.location.href).toContain(PageLinks.auth.login)
    );
  });
});
