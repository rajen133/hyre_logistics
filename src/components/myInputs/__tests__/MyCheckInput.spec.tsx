import React from "react";
import MyCheckInput from "../MyCheckInput";
import { render } from "utils/test-utils";
import { Formik } from "formik";
import user from "@testing-library/user-event";

describe("MyCheckInput", () => {
  describe("for single value", () => {
    it("should render", () => {
      const { container } = render(
        <Formik initialValues={{ grade: "" }} onSubmit={() => {}}>
          <MyCheckInput name={"grade"} label={"Grade V"} defaultValue={"5"} />
        </Formik>,
      );
      expect(container).toBeInTheDocument();
    });
    it("should toggle the value", async () => {
      await user.setup();
      const { getByTestId, container } = render(
        <Formik initialValues={{ grade: "" }} onSubmit={() => {}}>
          <MyCheckInput name={"grade"} label={"Grade V"} defaultValue={"5"} />
        </Formik>,
      );
      await user.click(container.firstElementChild);
      let checkboxIcon = getByTestId("check-input-checkbox-icon");
      expect(checkboxIcon).toHaveClass("text-tBlue");

      await user.click(container.firstElementChild);
      checkboxIcon = getByTestId("check-input-checkbox-icon");
      expect(checkboxIcon).toHaveClass("text-gray-300");
    });
  });
  describe("for multiple value", () => {
    it("should render", () => {
      const { container } = render(
        <Formik initialValues={{ grade: [] }} onSubmit={() => {}}>
          <MyCheckInput name={"grade"} label={"Grade V"} defaultValue={"5"} />
        </Formik>,
      );
      expect(container).toBeInTheDocument();
    });
    it("should toggle the value", async () => {
      await user.setup();
      const { getByTestId, container } = render(
        <Formik initialValues={{ grade: [] }} onSubmit={() => {}}>
          <MyCheckInput name={"grade"} label={"Grade V"} defaultValue={"5"} />
        </Formik>,
      );
      await user.click(container.firstElementChild);
      let checkboxIcon = getByTestId("check-input-checkbox-icon");
      expect(checkboxIcon).toHaveClass("text-tBlue");

      await user.click(container.firstElementChild);
      checkboxIcon = getByTestId("check-input-checkbox-icon");

      expect(checkboxIcon).toHaveClass("text-gray-300");
    });
  });
});
