import React from "react";
import { render, screen } from "utils/test-utils";
import { MyButton } from "../index";
import { fireEvent } from "@testing-library/react";
import { vi } from "vitest";
import { IconTypeEnum } from "interfaces";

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
      <MyButton disabled={true} name={"disabled"} onClick={mockHandler} />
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
    render(<MyButton isLoading={true} />);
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
      />
    );
    const { height, paddingTop } = window.getComputedStyle(
      container?.firstChild
    );

    expect(parseFloat(height)).toBe(100);
    expect(parseFloat(paddingTop)).toBe(20);
  });
  describe("for size=sm|md|lg ", () => {
    it("should have height=25px,text=12px,px-3 if size=sm ", function () {
      const { container } = render(<MyButton size={"sm"} />);
      const componentNode = container?.firstChild;
      expect(componentNode).toHaveClass("text-[12px] h-[25px] px-3");
    });
    it("should have height=30px,text=14px,px-3 if size=md ", function () {
      const { container } = render(<MyButton size={"md"} />);
      const componentNode = container?.firstChild;
      expect(componentNode).toHaveClass("text-[14px] h-[30px] px-3");
    });
    it("should have height=40px,text=16px,px-5 if size=lg ", function () {
      const { container } = render(<MyButton size={"lg"} />);
      const componentNode = container?.firstChild;
      expect(componentNode).toHaveClass("text-[16px] h-[40px] px-5");
    });
  });
  describe("dynamic colorType", () => {
    it("for colorType=primary, isOutline=false|true", function () {
      // for colorType="primary"
      const { container, rerender } = render(
        <MyButton iconType={IconTypeEnum.LEFT} colorType={"primary"} />
      );
      let componentNode = container?.firstChild;
      let iconEl = screen.getByTestId("btn-icon");
      expect(componentNode).toHaveClass("bg-primary  text-white");
      expect(iconEl).toHaveClass("text-white");
      // for isOutline=true
      rerender(
        <MyButton
          iconType={IconTypeEnum.LEFT}
          isOutline
          colorType={"primary"}
        />
      );
      componentNode = container?.firstChild;
      iconEl = screen.getByTestId("btn-icon");
      expect(componentNode).toHaveClass("border-primary  text-primary");
      expect(iconEl).toHaveClass("text-primary");
    });
    it("for colorType=secondary, isOutline=false|true", function () {
      // for colorType="secondary"
      const { container, rerender } = render(
        <MyButton iconType={IconTypeEnum.LEFT} colorType={"secondary"} />
      );
      let componentNode = container?.firstChild;
      let iconEl = screen.getByTestId("btn-icon");
      expect(componentNode).toHaveClass("bg-secondary text-white");
      expect(iconEl).toHaveClass("text-white");
      // for isOutline=true
      rerender(
        <MyButton
          iconType={IconTypeEnum.LEFT}
          isOutline
          colorType={"secondary"}
        />
      );
      componentNode = container?.firstChild;
      iconEl = screen.getByTestId("btn-icon");
      expect(componentNode).toHaveClass(
        "bg-transparent text-secondary  border-secondary"
      );
      expect(iconEl).toHaveClass("text-secondary");
    });
    it("for colorType=danger, isOutline=false|true", function () {
      // for colorType="danger",isOutline=true
      const { container, rerender } = render(
        <MyButton isOutline iconType={IconTypeEnum.LEFT} colorType={"danger"} />
      );
      let componentNode = container?.firstChild;
      let iconEl = screen.getByTestId("btn-icon");
      expect(componentNode).toHaveClass("border-red-500  text-red-500");
      expect(iconEl).toHaveClass("text-red-500");
      //isOutline=false
      rerender(<MyButton iconType={IconTypeEnum.LEFT} colorType={"danger"} />);
      componentNode = container?.firstChild;
      iconEl = screen.getByTestId("btn-icon");
      expect(componentNode).toHaveClass("bg-red-500  text-white");
      expect(iconEl).toHaveClass("text-white");
    });
    it("for colorType=white, isOutline=false|true", function () {
      // for colorType="white",isOutline=true
      const { container, rerender } = render(
        <MyButton isOutline iconType={IconTypeEnum.LEFT} colorType={"white"} />
      );
      let componentNode = container?.firstChild;
      let iconEl = screen.getByTestId("btn-icon");
      expect(componentNode).toHaveClass("border-black  text-black");
      expect(iconEl).toHaveClass("text-black");
      //isOutline=false
      rerender(<MyButton iconType={IconTypeEnum.LEFT} colorType={"white"} />);
      componentNode = container?.firstChild;
      iconEl = screen.getByTestId("btn-icon");
      expect(componentNode).toHaveClass("bg-white  text-black");
      expect(iconEl).toHaveClass("text-black");
    });
    it("for colorType=undefined, isOutline=undefined", function () {
      // for colorType="undefined"
      const { container, rerender } = render(
        <MyButton iconType={IconTypeEnum.LEFT} />
      );
      let componentNode = container?.firstChild;
      let iconEl = screen.getByTestId("btn-icon");
      expect(componentNode).toHaveClass("bg-primary  text-white");
      expect(iconEl).toHaveClass("text-white");
      // for isOutline=true
      rerender(<MyButton iconType={IconTypeEnum.LEFT} isOutline />);
      componentNode = container?.firstChild;
      iconEl = screen.getByTestId("btn-icon");
      expect(componentNode).toHaveClass("border-primary  text-primary");
      expect(iconEl).toHaveClass("text-primary");
    });
  });
});
