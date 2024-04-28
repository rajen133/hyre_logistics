import React from "react";
import { render, screen } from "utils/test-utils";
import MyButton from "../MyButton";
import { IconTypeEnum } from "interfaces";
import { fireEvent } from "@testing-library/react";
import { vi } from "vitest";

describe("MyButton", () => {
  it("should render button", () => {
    const { container } = render(<MyButton />);
    expect(container).toBeInTheDocument();
  });
  it("should display name if name passed", () => {
    render(<MyButton name={"Gold"} />);
    const name = screen.getByText("Gold");
    expect(name).toBeInTheDocument();
  });
  it("should disable click if disabled=true", () => {
    const mockHandler = vi.fn();
    render(
      <MyButton disabled={true} name={"disabled"} onClick={mockHandler} />,
    );
    const button = screen.getByRole("button", {
      name: "disabled",
    });
    fireEvent.click(button);
    expect(mockHandler).toHaveBeenCalledTimes(0);
  });
  it("should render icon if icon type is passed", () => {
    render(<MyButton iconType={IconTypeEnum.ADD} />);
    const icon = screen.getByTestId("btn-icon");
    expect(icon).toBeInTheDocument();
  });
  it("should display 'Please wait...' if isLoading true", () => {
    render(<MyButton isLoading={true} name={"Hero"} />);
    const loadingTest = screen.getByText("Please wait...");
    expect(loadingTest).toBeInTheDocument();
  });
  it("should override the class height and other class property if custom styles is passed", () => {
    const { container } = render(
      <MyButton
        style={{
          height: "100px",
          paddingTop: "20px",
        }}
      />,
    );
    const { height, paddingTop } = window.getComputedStyle(
      container?.firstChild,
    );

    expect(parseFloat(height)).toBe(100);
    expect(parseFloat(paddingTop)).toBe(20);
  });
  // describe("for size=sm|md|lg ", () => {
  //   it("should have height=25px,text=12px,px-3 if size=sm ", function () {
  //     const { container } = render(<MyButton size={"sm"} />);
  //     const componentNode = container?.firstChild;
  //     expect(componentNode).toHaveClass("text-[12px] h-[25px] px-3");
  //   });
  //   it("should have height=30px,text=14px,px-3 if size=md ", function () {
  //     const { container } = render(<MyButton size={"md"} />);
  //     const componentNode = container?.firstChild;
  //     expect(componentNode).toHaveClass("text-[14px] h-[30px] px-3");
  //   });
  //   it("should have height=40px,text=16px,px-4 if size=lg ", function () {
  //     const { container } = render(<MyButton size={"lg"} />);
  //     const componentNode = container?.firstChild;
  //     expect(componentNode).toHaveClass("text-[16px] h-[40px]  px-4");
  //   });
  // });
});
