import React from "react";
import MyBSDateField from "../MyBSDateField";
import MyADDateField from "../MyADDateField";
import { render } from "utils/test-utils";
import { Formik } from "formik";
import user from "@testing-library/user-event";
const adDateFieldName = "date_ad";
const bsDateFieldName = "date_bs";
describe("Date selector", () => {
  it("should render", async () => {
    await user.setup();
    const { container } = render(
      <Formik initialValues={{ date_ad: "", date_bs: "" }} onSubmit={() => {}}>
        <>
          <MyADDateField
            bsDateFieldName={bsDateFieldName}
            name={adDateFieldName}
          />
          <MyBSDateField
            adDateFieldName={adDateFieldName}
            name={bsDateFieldName}
          />
        </>
      </Formik>,
    );
    expect(container).toBeInTheDocument();
  });
});
