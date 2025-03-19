import React from "react";
import { MyFormSubmitButton, MyInput, MyModal } from "components";
import { Form, Formik } from "formik";

function EditUserProfile({ onClose }: { onClose: any }) {
  return (
    <MyModal title={"Setup your profile"} onCancel={onClose}>
      <Formik initialValues={{}} onSubmit={() => {}}>
        <Form className={"flex flex-col gap-4 mt-4"}>
          <div className={"grid grid-cols-2 gap-4"}>
            <MyInput
              name={"name.first"}
              placeholder={"Enter your first name"}
              isRequired
              label={"First name"}
            />
            <MyInput
              name={"name.last"}
              placeholder={"Enter your last name"}
              isRequired
              label={"Last name"}
            />
          </div>

          <MyInput
            name={"Contact"}
            placeholder={"Enter your contact number"}
            isRequired
            label={"Contact"}
          />
          <MyFormSubmitButton />
        </Form>
      </Formik>
    </MyModal>
  );
}

export default EditUserProfile;
