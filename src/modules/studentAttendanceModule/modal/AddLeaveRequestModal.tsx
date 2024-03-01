import React, { useContext } from "react";
import { LeaveRequestContext } from "../context";
import {
  BoxModal,
  FormSubmitButtonsComponent,
  MyTextAreaInput,
} from "components";
import { Form, Formik } from "formik";

import { useNavigate } from "react-router-dom";
import { PageLinks } from "routes";
import { AD_BSForm } from "contents";
import moment from "moment";
import { AppContext } from "context";
import { LeaveRequestFormik } from "../helpers";

function AddLeaveRequestModal() {
  const {
    createLeaveRequestHandler,
    handlers: { getListsHandler },
  } = useContext(LeaveRequestContext);
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const navigate = useNavigate();
  const closeHandler = () => {
    navigate(PageLinks.leaveRequest.list);
  };
  const onSubmitHandler = async (values: any) => {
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
          onSubmit={onSubmitHandler}
          initialValues={LeaveRequestFormik.initialValues()}
          validationSchema={LeaveRequestFormik.validationSchema}
        >
          {({ values }) => {
            return (
              <Form className={"flex flex-col gap-5"}>
                <div>
                  <div className={"grid grid-cols-2 gap-2"}>
                    <AD_BSForm
                      isRequired
                      inputSize={"sm"}
                      name={"from"}
                      label={"From"}
                    />
                    <AD_BSForm inputSize={"sm"} name={"to"} label={"To"} />
                  </div>
                  <i className={"text-gray-500 text-[12px]"}>
                    For single day, please select from date only.
                  </i>
                </div>

                <MyTextAreaInput
                  inputSize={"sm"}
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

export default AddLeaveRequestModal;
