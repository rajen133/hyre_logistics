import React, { useState } from "react";
import { MyButton, MyFormSubmitButton, MyInput, MyModal } from "components";
import { AppIconType } from "interfaces";
import { Form, Formik } from "formik";

function UploadReceiptComponent() {
  const [isOpen, setOpen] = useState(false);
  return (
    <>
      <MyButton
        variant={"outlined"}
        onClick={() => setOpen(true)}
        iconType={AppIconType.RECEIPT}
        name={"Upload Receipt"}
      />
      {isOpen && (
        <MyModal title={"Upload Receipt"} onCancel={() => setOpen(false)}>
          <Formik initialValues={{}} onSubmit={() => {}}>
            <Form className={"flex flex-col gap-2"}>
              <MyInput
                name={"amount"}
                placeholder={"Eg: 100"}
                inputType={"number"}
                isRequired
                label={"Loaded amount"}
              />
              <MyInput
                placeholder={"Enter remarks"}
                name={"remarks"}
                inputType={"text-area"}
                label={"Remarks"}
              />
              <MyFormSubmitButton />
            </Form>
          </Formik>
        </MyModal>
      )}
    </>
  );
}

export default UploadReceiptComponent;
