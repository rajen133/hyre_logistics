import React from "react";
import { MyAD_BSDateField } from "../";
import { render, screen } from "utils/test-utils";
import { Formik } from "formik";
import user from "@testing-library/user-event";
const adDateFieldName = "date_ad";
const bsDateFieldName = "date_bs";
describe("MyAD_BSDateField", () => {
  it("should render", async () => {
    await user.setup();
    const { container } = render(
      <Formik initialValues={{ date_ad: "", date_bs: "" }} onSubmit={() => {}}>
        <MyAD_BSDateField
          adDateFieldName={adDateFieldName}
          bsDateFieldName={bsDateFieldName}
          name={adDateFieldName}
        />
      </Formik>
    );
    expect(container).toBeInTheDocument();
    await user.click(screen.getByText("BS"));
    await user.click(screen.getByText("AD"));
  });
  it("should display error message", () => {
    const errMsg = "Something went wrong";
    render(
      <Formik
        initialValues={{}}
        initialTouched={{
          date_ad: true,
          date_bs: true,
        }}
        initialErrors={{
          date_bs: errMsg,
          date_ad: errMsg,
        }}
        onSubmit={() => {}}
      >
        <MyAD_BSDateField
          adDateFieldName={adDateFieldName}
          bsDateFieldName={bsDateFieldName}
        />
      </Formik>
    );
    const inputName = screen.getByText("* " + errMsg);
    expect(inputName).toBeInTheDocument();
  });
});
