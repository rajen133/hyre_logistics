import React from "react";
import { render } from "utils/test-utils";
import { PublicRouteComponent } from "../index";
import { AppContext } from "context";
import { MemoryRouter } from "react-router";
import { waitFor } from "@testing-library/react";

it("PublicRouteComponent redirects to '/' if authenticated", async () => {
  render(
    <MemoryRouter initialEntries={["/auth/login"]}>
      <AppContext.Provider
        value={{
          state: { isAuthenticated: true },
        }}
      >
        <PublicRouteComponent />
      </AppContext.Provider>
    </MemoryRouter>
  );
  await waitFor(() => expect(window.location.href).toContain("/"));
});
