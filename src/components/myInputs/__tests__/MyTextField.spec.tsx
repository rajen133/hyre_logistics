import React from "react";
import MyTextField from "../MyTextField";
import { render, screen } from "utils/test-utils";
import { Formik } from "formik";
import user from "@testing-library/user-event";

describe("MyTextField", () => {
  it("should render", () => {
    const { container } = render(
      <Formik initialValues={{ name: "" }} onSubmit={() => {}}>
        <MyTextField name={"name"} />
      </Formik>,
    );
    expect(container).toBeInTheDocument();
  });
  describe("Props", () => {
    it("should display label", () => {
      render(
        <Formik initialValues={{}} onSubmit={() => {}}>
          <MyTextField name={"name"} label={"Name"} />
        </Formik>,
      );
      const inputName = screen.getByRole("textbox", {
        name: "Name",
      });
      expect(inputName).toBeInTheDocument();
    });
    it("should display * if isRequired", () => {
      render(
        <Formik initialValues={{}} onSubmit={() => {}}>
          <MyTextField name={"name"} isRequired />
        </Formik>,
      );
      const inputName = screen.getByRole("textbox", {
        name: "*",
      });
      expect(inputName).toBeInTheDocument();
    });
  });
  it("should display error message", () => {
    const errMsg = "Something went wrong";
    render(
      <Formik
        initialValues={{}}
        initialTouched={{
          name: true,
        }}
        initialErrors={{
          name: errMsg,
        }}
        onSubmit={() => {}}
      >
        <MyTextField name={"name"} />
      </Formik>,
    );
    const inputName = screen.getByText("* " + errMsg);
    expect(inputName).toBeInTheDocument();
  });
  it("should update the value on type", async () => {
    await user.setup();
    render(
      <Formik initialValues={{ name: "" }} onSubmit={() => {}}>
        <MyTextField name={"name"} label={"Name"} />
      </Formik>,
    );
    const inputEl = screen.getByRole("textbox", {
      name: "Name",
    });
    await user.type(inputEl, "hello{enter}");
    expect(inputEl).toHaveValue("hello");
  });
});
