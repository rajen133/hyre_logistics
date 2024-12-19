import React, { useContext } from "react";

import {
  BoxModal,
  FormSubmitButtonsComponent,
  MySelectField,
  MyTextAreaInput,
} from "components";
import { Form, Formik } from "formik";

import { useNavigate } from "react-router-dom";
import moment from "moment";

import { AD_BSForm } from "contents";
import {
  AppContext,
  OptionContext,
  StudentLeaveRequestContext,
  StaffLeaveRequestContext,
} from "context";
import { useAuthorizationHook, useOptionHook, usePageQueryHook } from "hooks";
import { InformationEnum, RoleTypeEnum } from "interfaces";
import {
  decodeInformationOptionsHandler,
  decodeStaffOptionsHandler,
} from "utils";

import { LeaveRequestFormik } from "../helpers";
import { PageLinks } from "routes";

function AddLeaveRequestModal({ isForStaff }: { isForStaff?: boolean }) {
  const {
    createLeaveRequestHandler,
    handlers: { getListsHandler },
  } = useContext(StudentLeaveRequestContext);
  const {
    handlers: { editDetailsHandler, getListsHandler: getStaffListHandler },
  } = useContext(StaffLeaveRequestContext);
  const {
    options: { staffOptions },
  } = useContext(OptionContext);
  const {
    state: { profileDetails, activeYear },
  } = useContext(AppContext);
  const { checkRoleType } = useAuthorizationHook();
  const { navigateToReturnURL } = usePageQueryHook();
  const isAdmin = checkRoleType(RoleTypeEnum.ADMIN);
  const navigate = useNavigate();
  const closeHandler = () => {
    navigateToReturnURL(
      isForStaff
        ? PageLinks.leaveRequest.staffLeaveRequest
        : PageLinks.leaveRequest.studentLeaveRequest,
    );
  };
  const { getInformationOptionHandler } = useOptionHook();
  const leaveOptions = getInformationOptionHandler(InformationEnum.LEAVE_TYPE);
  const studentSubmitHandler = async (values: any) => {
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
  const staffSubmitHandler = async (values: any) => {
    editDetailsHandler(values, null, {
      onSuccess() {
        closeHandler();
        getStaffListHandler();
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
          onSubmit={isForStaff ? staffSubmitHandler : studentSubmitHandler}
          initialValues={
            isForStaff
              ? LeaveRequestFormik.staffInitialValues({
                  year_id: activeYear,
                  staff_id: isAdmin ? "" : profileDetails?.id,
                })
              : LeaveRequestFormik.studentInitialValues()
          }
          validationSchema={
            isForStaff
              ? LeaveRequestFormik.staffValidationSchema
              : LeaveRequestFormik.studentValidationSchema
          }
        >
          {({ errors }) => {
            console.log(errors);
            return (
              <Form className={"flex flex-col gap-3"}>
                {isForStaff && isAdmin && (
                  <MySelectField
                    inputSize={"sm"}
                    name={"staff_id"}
                    label={"Staff"}
                    isRequired
                    option={{
                      selectOptions: decodeStaffOptionsHandler(staffOptions),
                    }}
                  />
                )}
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
                  {!isForStaff ?? (
                    <i className={"text-gray-500 text-[12px]"}>
                      For single day, please select from date only.
                    </i>
                  )}
                </div>
                {isForStaff && (
                  <MySelectField
                    inputSize={"sm"}
                    name={"leave_type_id"}
                    label={"Leave type"}
                    isRequired
                    option={{
                      selectOptions:
                        decodeInformationOptionsHandler(leaveOptions),
                    }}
                  />
                )}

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
