import React, { useContext } from "react";

import { Form, Formik } from "formik";
import { useNavigate } from "react-router-dom";

import { PageLinks } from "routes";
import { BoxModal } from "components";

import { DepositFormik } from "../helpers";
import { DepositContext } from "../context";
import { EditDepositForm } from "../components";

function EditDepositPage() {
  const navigate = useNavigate();

  const {
    handlers: { editDetailsHandler, getListsHandler },
  } = useContext(DepositContext);

  const submitHandler = async (values: any, actions: any) => {
    editDetailsHandler(values, actions, {
      onSuccess(): any {
        getListsHandler();
        navigate(PageLinks.deposit.list);
      },
    });
  };
  return (
    <BoxModal
      title={"Add Student Deposit"}
      closeHandler={() => navigate(PageLinks.deposit.list)}
    >
      <Formik
        enableReinitialize
        initialValues={DepositFormik.initialValues()}
        validationSchema={DepositFormik.validationSchema}
        onSubmit={submitHandler}
      >
        <Form>
          <EditDepositForm />
        </Form>
      </Formik>
    </BoxModal>
  );
}

export default EditDepositPage;
