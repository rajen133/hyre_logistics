import React, { useContext, useState } from "react";
import { LeaveRequestContext } from "../context";
import { BoxModal, MyButton, MyTextAreaInput } from "components";
import { BusinessPermissionEnum, LeaveRequestStatusEnum } from "interfaces";
import { useAuthorizationHook, useDateHook } from "hooks";
import { Form, Formik } from "formik";
import * as yup from "yup";

import { decodeLeaveRequestStatus } from "../helpers";
import { OptionContext } from "context";

function LeaveRequestDetailsModal({ id, closeHandler }) {
  const { lists } = useContext(LeaveRequestContext);
  const { systemFormatDate } = useDateHook();
  const {
    optionObjects: {
      sectionOptionsObject,
      gradeLevelOptionsObject,
      streamOptionsObject,
      gradeOptionsObject,
      userLevelOptionsObject,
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
  return (
    <BoxModal
      width={500}
      title={"Leave Request Details"}
      closeHandler={() => closeHandler()}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={" bg-white rounded-md text-[12px]"}>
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
          <div className={"grid grid-cols-3 border-b-[1px] py-1"}>
            <span>Requested To :</span>
            <span className={"col-span-2"}>
              {details?.requested?.name || "-"}
            </span>
          </div>
          {(isApproved || isDeclined) && (
            <div className={"grid grid-cols-3 py-1  border-b-[1px]"}>
              <span>{isApproved ? "Approved By" : "Declined By"}:</span>
              <span className={"col-span-2"}>
                {details?.approved?.name || "-"}
              </span>
            </div>
          )}
          {isDeclined && (
            <div className={"bg-red-50 text-red-500 p-1 text-[12px]"}>
              {details?.response}
            </div>
          )}
          {!isDeclined && !isApproved && ActionButtons({ id })}
        </div>
        <div
          className={
            "flex flex-col gap-4 text-[14px] p-3 border-[1px] rounded-md"
          }
        >
          <div className={"flex flex-col"}>
            <span>To </span>
            <span>{details?.requested?.name || "-"}</span>
            {requestedLevel && <span>[{requestedLevel}]</span>}
          </div>
          <div>[{systemFormatDate(details?.date)}]</div>
          <p className={"text-justify"}>{details?.remarks}</p>
          <div className={"flex flex-col"}>
            <span className={"underline"}>Yours Sincerely</span>
            <span>{details?.requested_by?.name}</span>
            <span>
              [{gradeOptionsObject[details?.requested_by?.grade_id]?.name} (
              {gradeDetails || "-"})]
            </span>
          </div>
        </div>
      </div>
    </BoxModal>
  );
}

const ActionButtons = ({ id }) => {
  const {
    handlers: { editDetailsHandler },
  } = useContext(LeaveRequestContext);
  const { checkHaveAccess } = useAuthorizationHook();
  const [isDeclineOpen, setDeclineOpen] = useState(false);
  const canDelete = checkHaveAccess(
    BusinessPermissionEnum.LEAVE_REQUEST_DELETE,
  );
  const canApprove = checkHaveAccess(
    BusinessPermissionEnum.LEAVE_REQUEST_APPROVE,
  );
  const onSubmit = (values: any) => {
    let payload = {
      ...values,
      status: isDeclineOpen
        ? LeaveRequestStatusEnum.DECLINED
        : LeaveRequestStatusEnum.APPROVED,
    };
    editDetailsHandler(payload, null, {
      onSuccess() {
        setDeclineOpen(false);
      },
    });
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
