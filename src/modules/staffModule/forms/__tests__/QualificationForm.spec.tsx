import React from "react";
import { QualificationForm } from "../";
import { render } from "utils/test-utils";
import { Formik } from "formik";
import { StaffFormikValue, StepperFormValues } from "../../helpers";
describe("<QualificationForm/>", () => {
  it("should render qualification page", () => {
    const { container } = render(
      <Formik
        initialValues={StepperFormValues.academicDetails({
          qualifications: [StaffFormikValue.qualificationsInitialValue()],
          trainings: [StaffFormikValue.trainingInitialValue()],
        })}
        onSubmit={() => {}}
      >
        <QualificationForm />
      </Formik>
    );
    expect(container).toBeInTheDocument();
  });
});
