import React from "react";
import { render, screen } from "@testing-library/react";
import FormWrapperComponent from "../FormWrapperComponent";

describe("FormWrapperComponent", () => {
  it("renders title and children", () => {
    const title = "Test Title";
    const children = <div>Test Children</div>;
    render(
      <FormWrapperComponent title={title}>{children}</FormWrapperComponent>
    );
    expect(screen.getByText(title)).toBeInTheDocument();
    expect(screen.getByText("Test Children")).toBeInTheDocument();
  });

  it("renders title, description, and children", () => {
    const title = "Test Title";
    const description = "Test Description";
    const children = <div>Test Children</div>;
    render(
      <FormWrapperComponent title={title} description={description}>
        {children}
      </FormWrapperComponent>
    );

    // Assert title, description, and children are rendered correctly
    expect(screen.getByText(title)).toBeInTheDocument();
    expect(screen.getByText(description)).toBeInTheDocument();
    expect(screen.getByText("Test Children")).toBeInTheDocument();
  });

  it("renders without description", () => {
    const title = "Test Title";
    const children = <div>Test Children</div>;
    render(
      <FormWrapperComponent title={title}>{children}</FormWrapperComponent>
    );

    expect(screen.getByText(title)).toBeInTheDocument();
    expect(screen.queryByText("Test Description")).not.toBeInTheDocument();
    expect(screen.getByText("Test Children")).toBeInTheDocument();
  });
});
