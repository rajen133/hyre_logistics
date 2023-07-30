import React from "react";
import { SideNavComponent, NavComponent } from "../index";
import { render, screen } from "utils/test-utils";
import user from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { logDOM } from "@testing-library/react";
describe("<SideNavComponent/>", () => {
  test("Should Render SideNav", () => {
    const { container } = render(<SideNavComponent />);
    expect(container).toBeInTheDocument();
  });
});
describe("<NavComponent/>", () => {
  test("Should Render NavComponent", () => {
    const { container } = render(<NavComponent />);
    expect(container).toBeInTheDocument();
  });
  test("Should Render Nav link", async () => {
    const links = {
      path: "/",
      name: "home",
    };
    render(<NavComponent link={links} />);
    const el = screen.getByText("home");
    expect(el).toBeInTheDocument();
  });
  test("Should Render child link if passed", async () => {
    user?.setup();
    const links = {
      path: "/",
      name: "home",
      children: [
        {
          path: "/",
          name: "fun",
        },
      ],
    };
    const { container } = render(<NavComponent link={links} />);
    const navEl = container.firstElementChild?.firstElementChild;

    await user.click(navEl);
    expect(screen.getByText("fun")).toBeInTheDocument();
  });
});
