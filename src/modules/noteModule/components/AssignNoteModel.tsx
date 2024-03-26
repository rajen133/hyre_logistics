import React, { useContext } from "react";

import { Form, Formik } from "formik";
import { useParams } from "react-router-dom";

import { GradeGroupForm } from "contents";
import { ParamsStringEnum } from "interfaces";
import { BoxModal, FormSubmitButtonsComponent } from "components";

import { AssignNoteFormikValues } from "../helpers";
import { NotesContext } from "../context";

function AssignNoteModel({ closeHandler }) {
  const params = useParams<ParamsStringEnum>();
  const {
    details,
    assignGradeHandler,
    handlers: { getDetailsHandler },
  } = useContext(NotesContext);
  const onSubmitHandler = (values: any) => {
    assignGradeHandler(
      {
        id: details?.id,
        grade_id: values?.grade_id || "",
        ...(values?.level_id ? { level_id: values?.level_id } : {}),
        ...(values?.section_id ? { section_id: values?.section_id } : {}),
        ...(values?.stream_id ? { stream_id: values?.stream_id } : {}),
      },
      {
        onSuccess(payload?: any): any {
          getDetailsHandler(params?.id);
          closeHandler();
        },
      },
    );
  };
  return (
    <BoxModal closeHandler={() => closeHandler()} title={"Assign Grade"}>
      <Formik
        onSubmit={onSubmitHandler}
        initialValues={AssignNoteFormikValues.initialValues({})}
      >
        <Form className={"flex flex-col gap-2"}>
          <div className={"flex flex-col gap-2"}>
            <GradeGroupForm showLabel={true} year={{ hide: true }} />
          </div>

          <FormSubmitButtonsComponent
            cancelButton={{
              handler() {
                closeHandler();
              },
            }}
          />
        </Form>
      </Formik>
    </BoxModal>
  );
}

export default AssignNoteModel;
