import React, { useContext, useMemo, useState } from "react";

import {
  BusinessPermissionEnum,
  LeaveRequestInterface,
  LeaveRequestStatusEnum,
} from "interfaces";
import { useAuthorizationHook, useDateHook, useOptionHook } from "hooks";
import { Form, Formik } from "formik";
import * as yup from "yup";

import { BoxModal, MyButton, MyTextAreaInput } from "components";
import {
  AppContext,
  OptionContext,
  StaffLeaveRequestContext,
  StudentLeaveRequestContext,
} from "context";
import { decodeLeaveRequestStatus, getFullNameHandler } from "utils";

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
      gradeOptionsObject,
      userLevelOptionsObject,
      staffOptionsObject,
    },
  } = useContext(OptionContext);
  const details = useMemo(() => {
    return lists?.find((e) => e?.id == id);
  }, [lists]);
  if (!details) return <></>;
  const { text, color } = decodeLeaveRequestStatus(details?.status);
  const isApproved = details?.status === LeaveRequestStatusEnum.APPROVED;
  const isDeclined = details?.status === LeaveRequestStatusEnum.DECLINED;
  const { getFormattedGradeLabelHandler } = useOptionHook();
  const requestedLevel =
    userLevelOptionsObject[details?.requested?.position_id]?.level;
  const staffDetails = staffOptionsObject?.[details?.staff_id];
  const Details = {
    Status: (
      <div className={"flex items-start"}>
        <div
          style={{
            backgroundColor: color,
          }}
          className={`text-[12px] rounded-sm px-2 py-1 text-white`}
        >
          {text}
        </div>
      </div>
    ),
    ...(isForStaff &&
      details?.requested?.name && {
        "Requested To": (
          <span className={"col-span-2"}>
            {details?.requested?.name || "-"}
          </span>
        ),
      }),
    ...((isDeclined || isApproved) && {
      [isDeclined ? "Approved By" : "Declined By"]: (
        <span className={"col-span-2"}>{details?.approved?.name || "-"}</span>
      ),
    }),
  };
  return (
    <BoxModal
      width={500}
      title={"Leave Request Details"}
      closeHandler={() => closeHandler()}
    >
      <div className={"flex flex-col gap-4"}>
        {Object.keys(Details)?.map((key) => {
          return (
            <div className={"grid grid-cols-[150px_1fr]"} key={key}>
              <span className={"text-gray-500"}>{key}</span>
              <div>{Details?.[key]}</div>
            </div>
          );
        })}
        {/*Decline response*/}
        {isDeclined && (
          <div className={"bg-red-50 text-red-500 p-1 text-[14px]"}>
            {details?.response}
          </div>
        )}
        {/*action button*/}
        {ActionButtons({
          id: isForStaff ? details?.batch : id,
          onSuccessHandler: onSubmitHandler,
          isForStaff,
          details,
        })}
        <div className={"flex flex-col gap-4  p-3 border-[1px] rounded-md"}>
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
                {getFormattedGradeLabelHandler({
                  grade_id: details?.requested_by?.grade_id,
                  level_id: details?.requested_by?.level_id,
                  section_id: details?.requested_by?.section_id,
                  stream_id: details?.requested_by?.stream_id,
                }) || ""}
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
  details,
}: {
  id: string;
  onSuccessHandler?(): any;
  isForStaff: boolean;
  details: LeaveRequestInterface;
}) => {
  const {
    handlers: { editDetailsHandler },
  } = useContext(StudentLeaveRequestContext);

  const { declineApproveRequestHandler } = useContext(StaffLeaveRequestContext);
  const { checkHaveAccess, entity_id } = useAuthorizationHook();
  const [isDeclineOpen, setDeclineOpen] = useState(false);

  const canApprove =
    (!isForStaff &&
      checkHaveAccess(BusinessPermissionEnum.LEAVE_REQUEST_APPROVE)) ||
    (isForStaff &&
      checkHaveAccess(BusinessPermissionEnum.STAFF_LEAVE_REQUEST_APPROVE));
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
  if (!canApprove) return;
  if (isForStaff && details?.staff_id === entity_id) return;
  if (
    details?.status === LeaveRequestStatusEnum.DECLINED ||
    details?.status === LeaveRequestStatusEnum.APPROVED
  )
    return;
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
                label={"Response"}
              />
              <MyButton type={"submit"} name={"Submit"} />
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
      </Form>
    </Formik>
  );
};

export default LeaveRequestDetailsModal;
