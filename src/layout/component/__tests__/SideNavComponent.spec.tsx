import React from "react";
import {
  SideNavComponent,
  SingleNavComponent,
  GroupNavComponent,
} from "../index";
import { render, screen } from "utils/test-utils";
import user from "@testing-library/user-event";

describe("<SideNavComponent/>", () => {
  test("Should Render SideNav", () => {
    const { container } = render(<SideNavComponent />);
    expect(container).toBeInTheDocument();
  });
});

describe("<SingleNavComponent/>", () => {
  test("Should Render NavComponent", () => {
    const { container } = render(<SingleNavComponent />);
    expect(container).toBeInTheDocument();
  });
  test("Should Render Nav link", async () => {
    const links = {
      path: "/",
      name: "home",
    };
    render(<SingleNavComponent link={links} />);
    const el = screen.getByText("home");
    expect(el).toBeInTheDocument();
  });
});

describe("<GroupNavComponent/>", () => {
  test("Should Render GroupNavComponent", () => {
    const { container } = render(<GroupNavComponent />);
    expect(container).toBeInTheDocument();
  });
  test("Should Render Nav link", async () => {
    const links = {
      path: "/",
      name: "home",
    };
    render(<GroupNavComponent link={links} />);
    const el = screen.getByText("home");
    expect(el).toBeInTheDocument();
  });
  test("Should Render child on click toggle", async () => {
    user?.setup();
    const links = {
      path: "/",
      name: "home",
    };
    const { container } = render(
      <GroupNavComponent link={links}>
        <div>Hello</div>
      </GroupNavComponent>
    );
    const navEl = container.firstElementChild?.firstElementChild;
    await user.click(navEl);
    expect(screen.getByText("Hello")).toBeInTheDocument();
  });
});
