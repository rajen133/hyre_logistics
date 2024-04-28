import React from "react";
import MySelectField from "../MySelectField";
import { render, screen } from "utils/test-utils";
import { Formik } from "formik";
import user from "@testing-library/user-event";

const options = [
  { value: "option1", label: "Option 1" },
  { value: "option2", label: "Option 2" },
];
describe("MySelectField", () => {
  it("should render", () => {
    const { container } = render(
      <Formik initialValues={{ name: "" }} onSubmit={() => {}}>
        <MySelectField
          option={{
            selectOptions: options,
          }}
          name={"name"}
        />
      </Formik>,
    );
    expect(container).toBeInTheDocument();
  });
  describe("Props", () => {
    it("should display label", () => {
      render(
        <Formik initialValues={{}} onSubmit={() => {}}>
          <MySelectField
            option={{
              selectOptions: options,
            }}
            name={"name"}
            label={"Name"}
          />
        </Formik>,
      );
      const inputName = screen.getByText("Name");
      expect(inputName).toBeInTheDocument();
    });
    it("should display * if isRequired", () => {
      render(
        <Formik initialValues={{}} onSubmit={() => {}}>
          <MySelectField
            option={{
              selectOptions: options,
            }}
            name={"name"}
            isRequired
          />
        </Formik>,
      );
      const inputName = screen.getByText("*");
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
        <MySelectField
          option={{
            selectOptions: options,
          }}
          name={"name"}
        />
      </Formik>,
    );
    const inputName = screen.getByText("* " + errMsg);
    expect(inputName).toBeInTheDocument();
  });
  it("should select single option", async () => {
    await user.setup();
    render(
      <Formik initialValues={{ name: "" }} onSubmit={() => {}}>
        <MySelectField
          option={{
            selectOptions: options,
          }}
          name={"name"}
          label={"Select Option"}
        />
      </Formik>,
    );
    const selectInput = screen.getByRole("combobox");
    await user.click(selectInput);

    const option1Element = screen.getByText("Option 1");

    await user.click(option1Element);
    expect(selectInput).toHaveValue("");
  });
  it("should select multiple option", async () => {
    await user.setup();
    render(
      <Formik initialValues={{ name: [] }} onSubmit={() => {}}>
        <MySelectField
          option={{
            selectOptions: options,
          }}
          name={"name"}
          label={"Select Option"}
        />
      </Formik>,
    );
    const selectInput = screen.getByRole("combobox");
    await user.click(selectInput);

    const option1Element = screen.getByText("Option 1");

    await user.click(option1Element);
    expect(selectInput).toHaveValue("");
  });
});
