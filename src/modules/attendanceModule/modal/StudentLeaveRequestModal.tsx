import React, { useContext } from "react";

import {
  BoxModal,
  FormSubmitButtonsComponent,
  MyTextAreaInput,
} from "components";
import { Form, Formik } from "formik";

import moment from "moment";

import { AD_BSForm } from "contents";
import { AppContext, StudentLeaveRequestContext } from "context";
import { usePageQueryHook } from "hooks";

import { StudentLeaveRequestFormik } from "../helpers";
import { PageLinks } from "routes";

function StudentLeaveRequestModal() {
  const {
    createLeaveRequestHandler,
    handlers: { getListsHandler },
  } = useContext(StudentLeaveRequestContext);

  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const { navigateToReturnURL } = usePageQueryHook();
  const closeHandler = () => {
    navigateToReturnURL(PageLinks.studentLeaveRequest.list);
  };
  const submitHandler = async (values: any) => {
    let payload = [];
    const fromDate = values?.from;
    const toDate = values?.to;
    if (fromDate && toDate) {
      const daysDiff = moment(toDate).diff(fromDate, "days");
      let dates = [];
      for (let i = 0; i < Math.abs(daysDiff); i++) {
        dates[i] = moment(fromDate).add(i, "day").format("YYYY-MM-DD");
      }
      dates?.forEach((e) => {
        payload.push({
          student_id: profileDetails?.entity_id,
          date: e,
          remarks: values?.remarks,
        });
      });
    } else {
      payload.push({
        student_id: profileDetails?.id,
        date: fromDate,
        remarks: values?.remarks,
      });
    }
    createLeaveRequestHandler(payload, {
      onSuccess(payload) {
        getListsHandler();
        closeHandler();
      },
    });
  };

  return (
    <BoxModal
      width={500}
      title={"Add Leave Request"}
      closeHandler={() => closeHandler()}
    >
      <div>
        <Formik
          enableReinitialize
          onSubmit={submitHandler}
          initialValues={StudentLeaveRequestFormik.initialValues()}
          validationSchema={StudentLeaveRequestFormik.validationSchema}
        >
          {() => {
            return (
              <Form className={"flex flex-col gap-3"}>
                <div>
                  <div className={"grid grid-cols-2 gap-2"}>
                    <AD_BSForm isRequired name={"from"} label={"From"} />
                    <AD_BSForm name={"to"} label={"To"} />
                  </div>
                  <i className={"text-gray-500 text-[12px]"}>
                    For single day, please select from date only.
                  </i>
                </div>

                <MyTextAreaInput
                  name={"remarks"}
                  label={"Reason for leave"}
                  isRequired
                />
                <FormSubmitButtonsComponent />
              </Form>
            );
          }}
        </Formik>
      </div>
    </BoxModal>
  );
}

export default StudentLeaveRequestModal;
