import React, { useContext, useState } from "react";

import { BusinessPermissionEnum, LeaveRequestStatusEnum } from "interfaces";
import { useAuthorizationHook, useDateHook } from "hooks";
import { Form, Formik } from "formik";
import * as yup from "yup";

import { BoxModal, MyButton, MyTextAreaInput } from "components";
import {
  AppContext,
  OptionContext,
  StudentLeaveRequestContext,
  StaffLeaveRequestContext,
} from "context";
import { getFullNameHandler, decodeLeaveRequestStatus } from "utils";

function LeaveRequestDetailsModal({
  id,
  closeHandler,
  isForStaff,
  onSubmitHandler,
}: {
  id: string;
  closeHandler(): any;
  onSubmitHandler?(): any;
  isForStaff: boolean;
}) {
  const { lists: studentLists } = useContext(StudentLeaveRequestContext);
  const { lists: staffLists } = useContext(StaffLeaveRequestContext);
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  let lists = studentLists;
  if (isForStaff) {
    lists = staffLists;
  }

  const { systemFormatDate } = useDateHook();
  const {
    optionObjects: {
      sectionOptionsObject,
      gradeLevelOptionsObject,
      streamOptionsObject,
      gradeOptionsObject,
      userLevelOptionsObject,
      staffOptionsObject,
    },
  } = useContext(OptionContext);
  const details = lists?.find((e) => e?.id == id);
  if (!details) return <></>;
  const { text, color } = decodeLeaveRequestStatus(details?.status);
  const isApproved = details?.status === LeaveRequestStatusEnum.APPROVED;
  const isDeclined = details?.status === LeaveRequestStatusEnum.DECLINED;

  const gradeDetails = `${
    details?.requested_by?.level_id
      ? `${
          gradeLevelOptionsObject?.[details?.requested_by?.level_id]?.name ||
          "-"
        }`
      : ""
  }${
    details?.requested_by?.stream_id
      ? `-${
          streamOptionsObject?.[details?.requested_by?.stream_id]?.name || "-"
        }`
      : ""
  }${
    details?.requested_by?.section_id
      ? `-${
          sectionOptionsObject?.[details?.requested_by?.section_id]?.name || "-"
        }`
      : ""
  }`;
  const requestedLevel =
    userLevelOptionsObject[details?.requested?.position_id]?.level;
  const staffDetails = staffOptionsObject?.[details?.staff_id];
  return (
    <BoxModal
      width={500}
      title={"Leave Request Details"}
      closeHandler={() => closeHandler()}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={" bg-white rounded-md text-[14px]"}>
          <div className={"grid grid-cols-3 border-b-[1px] py-1"}>
            <span>Status :</span>
            <div className={"flex items-start"}>
              <div
                style={{
                  backgroundColor: color,
                }}
                className={`text-[12px] rounded-sm px-2 text-white`}
              >
                {text}
              </div>
            </div>
          </div>
          {!isForStaff && (
            <div className={"grid grid-cols-3 border-b-[1px] py-1"}>
              <span>Requested To :</span>
              <span className={"col-span-2"}>
                {details?.requested?.name || "-"}
              </span>
            </div>
          )}
          {(isApproved || isDeclined) && (
            <div className={"grid grid-cols-3 py-1  border-b-[1px]"}>
              <span>{isApproved ? "Approved By" : "Declined By"}:</span>
              <span className={"col-span-2"}>
                {details?.approved?.name || "-"}
              </span>
            </div>
          )}
          {isDeclined && (
            <div className={"bg-red-50 text-red-500 p-1 text-[14px]"}>
              {details?.response}
            </div>
          )}
          {!(isDeclined || isApproved) &&
            ActionButtons({
              id,
              onSuccessHandler: onSubmitHandler,
              isForStaff,
            })}
        </div>
        <div
          className={
            "flex flex-col gap-4 text-[14px] p-3 border-[1px] rounded-md"
          }
        >
          {isForStaff ? <></> : <div>{systemFormatDate(details?.date)}</div>}
          <div className={"flex flex-col"}>
            <span>To, </span>
            <span>
              {isForStaff
                ? profileDetails?.tenant?.name || "-"
                : details?.requested?.name || "-"}
            </span>
            {requestedLevel && !isForStaff && <span>[{requestedLevel}]</span>}
          </div>
          <p className={"text-justify"}>{details?.remarks}</p>
          <div className={"flex flex-col"}>
            <span className={"underline"}>Yours Sincerely</span>
            <span>{details?.requested_by?.name}</span>
            {isForStaff ? (
              <span>{getFullNameHandler(staffDetails)}</span>
            ) : (
              <span>
                {gradeOptionsObject[details?.requested_by?.grade_id]?.name}
                {gradeDetails || ""}
              </span>
            )}
          </div>
        </div>
      </div>
    </BoxModal>
  );
}

const ActionButtons = ({
  id,
  onSuccessHandler,
  isForStaff,
}: {
  id: string;
  onSuccessHandler?(): any;
  isForStaff: boolean;
}) => {
  const {
    handlers: { editDetailsHandler },
  } = useContext(StudentLeaveRequestContext);
  const { declineApproveRequestHandler } = useContext(StaffLeaveRequestContext);
  const { checkHaveAccess } = useAuthorizationHook();
  const [isDeclineOpen, setDeclineOpen] = useState(false);
  const canDelete = checkHaveAccess(
    BusinessPermissionEnum.LEAVE_REQUEST_DELETE,
  );
  const canApprove = checkHaveAccess(
    BusinessPermissionEnum.LEAVE_REQUEST_APPROVE,
  );
  const onSubmit = async (values: any) => {
    let payload = {
      ...values,
      status: isDeclineOpen
        ? LeaveRequestStatusEnum.DECLINED
        : LeaveRequestStatusEnum.APPROVED,
    };
    if (isForStaff) {
      payload = {
        action: isDeclineOpen
          ? LeaveRequestStatusEnum.DECLINED
          : LeaveRequestStatusEnum.APPROVED,
        remarks: values?.response,
      };
      await declineApproveRequestHandler(values?.id, payload, {
        onSuccess() {
          setDeclineOpen(false);
          typeof onSuccessHandler == "function" && onSuccessHandler();
        },
      });
    } else {
      editDetailsHandler(payload, null, {
        onSuccess() {
          setDeclineOpen(false);
          typeof onSuccessHandler == "function" && onSuccessHandler();
        },
      });
    }
  };

  return (
    <Formik
      initialValues={{
        id,
        response: "",
      }}
      validationSchema={yup.object().shape({
        response: yup.string().required("Response is required"),
      })}
      onSubmit={onSubmit}
    >
      <Form className={"flex items-center gap-2 mt-2"}>
        {canDelete && (
          <>
            {isDeclineOpen && (
              <BoxModal
                closeSize={"30px"}
                closeHandler={() => setDeclineOpen(false)}
                width={500}
                titleFontSize={"text-[16px]"}
                title={"Decline Leave Request"}
              >
                <div className={"flex flex-col gap-2"}>
                  <MyTextAreaInput
                    isRequired
                    name={"response"}
                    inputSize={"sm"}
                    label={"Response"}
                  />
                  <MyButton type={"submit"} size={"sm"} name={"Submit"} />
                </div>
              </BoxModal>
            )}
            <MyButton
              name={"Decline"}
              colorType={"danger"}
              isOutline
              onClick={() => setDeclineOpen(true)}
              size={"sm"}
            />
          </>
        )}

        {canApprove && (
          <MyButton
            name={"Approve"}
            type={"button"}
            onClick={() =>
              onSubmit({
                id,
              })
            }
            colorType={"blue"}
            size={"sm"}
          />
        )}
      </Form>
    </Formik>
  );
};

export default LeaveRequestDetailsModal;
