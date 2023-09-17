import React from "react";
import { ExperienceForm } from "../";
import { render } from "utils/test-utils";
import { Formik } from "formik";
import { StaffFormikValue, StepperFormValues } from "../../helpers";
describe("<ExperienceForm/>", () => {
  it("should render experience page", () => {
    const { container } = render(
      <Formik
        initialValues={StepperFormValues.experienceDetails({
          professional_experiences: [
            StaffFormikValue.professionalExperienceInitialValue(),
          ],
        })}
        onSubmit={() => {}}
      >
        <ExperienceForm />
      </Formik>
    );
    expect(container).toBeInTheDocument();
  });
});
