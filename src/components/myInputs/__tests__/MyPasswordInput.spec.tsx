import React from "react";
import MyPasswordInput from "../MyPasswordInput";
import { render, screen } from "utils/test-utils";
import { Formik } from "formik";
import user from "@testing-library/user-event";

describe("MyPasswordInput", () => {
  it("should render", () => {
    const { container } = render(
      <Formik initialValues={{ name: "" }} onSubmit={() => {}}>
        <MyPasswordInput name={"name"} />
      </Formik>,
    );
    expect(container).toBeInTheDocument();
  });

  describe("Props", () => {
    it("should display label", () => {
      render(
        <Formik initialValues={{}} onSubmit={() => {}}>
          <MyPasswordInput name={"name"} label={"Name"} />
        </Formik>,
      );
      const inputName = screen.getByLabelText("Name");
      expect(inputName).toBeInTheDocument();
    });
    it("should display * if isRequired", () => {
      render(
        <Formik initialValues={{}} onSubmit={() => {}}>
          <MyPasswordInput name={"name"} isRequired />
        </Formik>,
      );
      const inputName = screen.getByLabelText("*");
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
        <MyPasswordInput name={"name"} />
      </Formik>,
    );
    const inputName = screen.getByText("* " + errMsg);
    expect(inputName).toBeInTheDocument();
  });
  it("should update the value on type", async () => {
    await user.setup();
    const { container } = render(
      <Formik initialValues={{ name: "" }} onSubmit={() => {}}>
        <MyPasswordInput name={"name"} label={"name"} />
      </Formik>,
    );
    const inputEl = screen.getByLabelText("name");
    await user.type(inputEl, "hello{enter}");
    expect(inputEl).toHaveValue("hello");
  });
  it("should change type=text & type=password if toggle", async () => {
    await user.setup();
    render(
      <Formik initialValues={{ name: "" }} onSubmit={() => {}}>
        <MyPasswordInput name={"name"} label={"name"} />
      </Formik>,
    );
    const inputEl = screen.getByLabelText("name");
    const toggleInput = screen.getByTestId("passwordInput-toggle");
    await user.click(toggleInput);
    expect(inputEl).toHaveAttribute("type", "text");

    await user.click(toggleInput);
    expect(inputEl).toHaveAttribute("type", "password");
  });
});
