import React, { useContext, useEffect } from "react";

import {
  BoxModal,
  FormSubmitButtonsComponent,
  MyADDateField,
  MySelectField,
  MyTextAreaInput,
  MyUploadFile,
} from "components";
import { Form, Formik, useFormikContext } from "formik";

import { AppContext, OptionContext, StaffLeaveRequestContext } from "context";
import { useAuthorizationHook, useOptionHook, usePageQueryHook } from "hooks";
import {
  InformationEnum,
  RoleTypeEnum,
  StaffLeaveRequestInterface,
} from "interfaces";
import {
  decodeInformationOptionsHandler,
  decodeStaffOptionsHandler,
  getDateRangeHandler,
} from "utils";

import { StaffLeaveRequestFormik } from "../helpers";
import { PageLinks } from "routes";
import moment from "moment";

function StaffLeaveRequestModal() {
  const {
    handlers: { editDetailsHandler, getListsHandler },
  } = useContext(StaffLeaveRequestContext);

  const {
    state: { profileDetails, activeYear },
  } = useContext(AppContext);
  const { checkRoleType } = useAuthorizationHook();
  const { navigateToReturnURL } = usePageQueryHook();
  const isAdmin = checkRoleType(RoleTypeEnum.ADMIN);
  const closeHandler = () => {
    navigateToReturnURL(PageLinks.staffLeaveRequest.list);
  };
  const submitHandler = async (values: any) => {
    await editDetailsHandler(values, null, {
      onSuccess() {
        closeHandler();
        getListsHandler();
      },
    });
  };
  return (
    <BoxModal
      width={800}
      title={"Add Leave Request"}
      closeHandler={() => closeHandler()}
    >
      <Formik
        enableReinitialize
        onSubmit={submitHandler}
        initialValues={StaffLeaveRequestFormik.initialValues({
          year_id: activeYear,
          staff_id: isAdmin ? "" : profileDetails?.entity_id,
        })}
        validationSchema={StaffLeaveRequestFormik.validationSchema}
      >
        {() => {
          return (
            <Form className={"flex flex-col gap-3"}>
              <LeaveRequestForm />
              <FormSubmitButtonsComponent />
            </Form>
          );
        }}
      </Formik>
    </BoxModal>
  );
}

function LeaveRequestForm() {
  const { getInformationOptionHandler } = useOptionHook();
  const { values, setFieldValue, errors } =
    useFormikContext<StaffLeaveRequestInterface>();
  const leaveOptions = getInformationOptionHandler(InformationEnum.LEAVE_TYPE);
  const {
    options: { staffOptions },
  } = useContext(OptionContext);
  const { checkRoleType } = useAuthorizationHook();
  const isAdmin = checkRoleType(RoleTypeEnum.ADMIN);
  useEffect(() => {
    // set leave days date
    (async () => {
      if (!(values?.from && values?.to && !errors["to"])) return;
      const dates = getDateRangeHandler(values?.from, values?.to);
      const days = dates?.reduce((previousValue, currentValue) => {
        previousValue[moment(currentValue).format("YYYY-MM-DD")] = 1;
        return previousValue;
      }, {});
      await setFieldValue("leave_by_date", days, true);
    })();
  }, [values?.from, values?.to, errors]);
  return (
    <div className={"grid grid-cols-2 h-full  gap-5"}>
      <div className={"col-span-1 flex flex-col gap-3"}>
        {isAdmin && (
          <MySelectField
            name={"staff_id"}
            label={"Staff"}
            isRequired
            option={{
              selectOptions: decodeStaffOptionsHandler(staffOptions),
            }}
          />
        )}
        <MySelectField
          name={"leave_type_id"}
          label={"Leave type"}
          isRequired
          option={{
            selectOptions: decodeInformationOptionsHandler(leaveOptions),
          }}
        />
        <div className={""}>
          <div className={"grid grid-cols-2 gap-2"}>
            <MyADDateField label={"From"} name={"from"} isRequired />{" "}
            <MyADDateField type={"date"} label={"To"} name={"to"} isRequired />
          </div>
        </div>

        <MyTextAreaInput
          name={"remarks"}
          label={"Reason for leave"}
          isRequired
        />
        <MyUploadFile documentType={"document"} name={"file"} label={"File"} />
      </div>
      <div className={"h-full bg-gray-50 rounded-md p-4"}>
        <div className={"flex flex-col gap-3"}>
          <span className={"font-displaySemiBold"}>Request Days</span>
          <div className={"flex flex-col gap-2 h-[400px] overflow-y-scroll"}>
            {Object.keys(values?.leave_by_date).map((key) => {
              return (
                <div
                  className={
                    "grid grid-cols-[150px_auto] items-center text-[14px]"
                  }
                  key={key}
                >
                  <span>{moment(key).format("YYYY MMM DD")}</span>
                  <MySelectField
                    name={`leave_by_date.${key}`}
                    option={{
                      selectOptions: [
                        {
                          label: "All day",
                          value: 1,
                        },
                        {
                          label: "Half day",
                          value: 0.5,
                        },
                      ],
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default StaffLeaveRequestModal;
