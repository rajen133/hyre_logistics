import React, { useContext, useEffect, useState } from "react";

import {
  BusinessPermissionEnum,
  LeaveRequestStatusEnum,
  ParamsStringEnum,
} from "interfaces";
import { useAuthorizationHook } from "hooks";
import { Form, Formik } from "formik";
import * as yup from "yup";

import {
  BoxModal,
  MyButton,
  MyTextAreaInput,
  UserTableProfile,
} from "components";
import {
  OptionContext,
  StaffLeaveRequestContext,
  StudentLeaveRequestContext,
} from "context";
import { capitalizeAfterSpace, decodeLeaveRequestStatus } from "utils";
import moment from "moment";
import { useNavigate, useParams } from "react-router-dom";
import { PageLinks } from "routes";

function LeaveRequestDetailsModal({
  isForStaff,
  isFromDashboard,
  closeHandler,
  propsId,
}: {
  isForStaff: boolean;
  isFromDashboard?: boolean;
  closeHandler?(): any;
  propsId?: string;
}) {
  const params = useParams<ParamsStringEnum>();
  const {
    details: staffLeaveDetails,
    isDetailsLoading,
    handlers: { getDetailsHandler },
  } = useContext(StaffLeaveRequestContext);
  const {
    details: studentLeaveDetails,
    isDetailsLoading: isStudentDetailsLoading,
    handlers: { getDetailsHandler: getStudentDetailsHandler },
  } = useContext(StudentLeaveRequestContext);
  const {
    optionObjects: { informationOptionsObject, usersEntityIdOptionsObject },
  } = useContext(OptionContext);
  const navigate = useNavigate();
  const id = propsId || params?.id;

  const details = (() => {
    return {
      id: isForStaff ? staffLeaveDetails?.batch : studentLeaveDetails?.id,
      status: isForStaff
        ? staffLeaveDetails?.status
        : studentLeaveDetails?.status,
      declineResponse: isForStaff
        ? staffLeaveDetails?.response
        : studentLeaveDetails?.response,
      requestedDate: isForStaff
        ? staffLeaveDetails?.request_date
        : studentLeaveDetails?.requested_by?.requested_at,
      staffId: staffLeaveDetails?.staff_id,
      remarks: isForStaff
        ? staffLeaveDetails?.remarks
        : studentLeaveDetails?.remarks,
    };
  })();

  const { text, color } = decodeLeaveRequestStatus(details?.status);
  const isDeclined = details?.status === LeaveRequestStatusEnum.DECLINED;

  useEffect(() => {
    if (id) {
      isForStaff ? getDetailsHandler(id) : getStudentDetailsHandler(id);
    }
  }, [id, isForStaff]);

  const Details = {
    Status: (
      <div className={"flex items-start"}>
        <div
          style={{ backgroundColor: color }}
          className={"p-1 px-2 text-[12px] rounded-full  text-white"}
        >
          {capitalizeAfterSpace(text)}
        </div>
      </div>
    ),
    ...(isForStaff
      ? {
          Type: capitalizeAfterSpace(
            informationOptionsObject?.[staffLeaveDetails?.leave_type_id]
              ?.sub_category,
          ),
          "Leave days": staffLeaveDetails?.no_of_leave,
          "Leave date": `${moment(staffLeaveDetails?.from).format(
            "YYYY-MM-DD",
          )} to ${moment(staffLeaveDetails?.to).format("YYYY-MM-DD")}`,
          "Requested at": `${moment(staffLeaveDetails?.request_date).format(
            "YYYY-MM-DD",
          )}`,
          "Requested by": (
            <UserTableProfile
              details={{
                firstName:
                  usersEntityIdOptionsObject?.[staffLeaveDetails?.staff_id]
                    ?.name,
                role: usersEntityIdOptionsObject?.[staffLeaveDetails?.staff_id]
                  ?.type,
              }}
            />
          ),
        }
      : {
          "Leave date": `${moment(studentLeaveDetails?.date).format(
            "YYYY-MM-DD",
          )}`,
          "Requested at": `${moment(
            studentLeaveDetails?.requested_by?.requested_at,
          ).format("YYYY-MM-DD")}`,
          "Requested by": (
            <UserTableProfile
              details={{
                firstName: studentLeaveDetails?.requested_by?.name,
                role: "student",
              }}
            />
          ),
          ...(studentLeaveDetails?.status === LeaveRequestStatusEnum.APPROVED
            ? {
                "Approved at": `${moment(
                  studentLeaveDetails?.approved?.approved_on,
                ).format("YYYY-MM-DD")}`,
                "Approved by": (
                  <UserTableProfile
                    details={{
                      firstName: studentLeaveDetails?.approved?.name,
                      role: "student",
                    }}
                  />
                ),
              }
            : {}),
          ...(studentLeaveDetails?.status === LeaveRequestStatusEnum.DECLINED
            ? {
                "Declined at": `${moment(
                  studentLeaveDetails?.approved?.declined_on,
                ).format("YYYY-MM-DD")}`,
                "Declined by": (
                  <UserTableProfile
                    details={{
                      firstName: studentLeaveDetails?.approved?.name,
                      role: studentLeaveDetails?.approved?.type,
                    }}
                  />
                ),
              }
            : {}),
        }),
  };
  return (
    <BoxModal
      width={500}
      title={"Leave Request Details"}
      closeHandler={() =>
        isFromDashboard
          ? closeHandler()
          : navigate(
              isForStaff
                ? PageLinks.staffLeaveRequest.list
                : PageLinks.studentLeaveRequest.list,
            )
      }
    >
      {isDetailsLoading || isStudentDetailsLoading ? (
        <span className={"text-center text-gray-500"}>Loading...</span>
      ) : (
        <div className={"flex flex-col gap-4 text-[14px]"}>
          <div className={"flex flex-col gap-4 "}>
            {Object.keys(Details)?.map((key) => {
              return (
                <div
                  className={"grid items-center grid-cols-[200px_1fr] "}
                  key={key}
                >
                  <span className={"text-gray-500"}>{key}</span>
                  <div className={"flex items-start text-black"}>
                    {Details[key]}
                  </div>
                </div>
              );
            })}
            <div className={"flex flex-col gap-2 "}>
              <span className={"text-gray-500"}>Reason</span>
              <p className={"border  text-left p-2 rounded-md"}>
                {details?.remarks}
              </p>
            </div>
          </div>

          {/*action button*/}
          <ActionButtons
            staff_id={id}
            id={id}
            isForStaff={isForStaff}
            status={details?.status}
          />
          {/*Decline response*/}
          {isDeclined && details?.declineResponse && (
            <div className={"flex flex-col gap-2 "}>
              <span className={"text-gray-500"}>Decline response</span>
              <p className={"border  text-left p-2 rounded-md"}>
                {details?.declineResponse}
              </p>
            </div>
          )}
        </div>
      )}
    </BoxModal>
  );
}

const ActionButtons = ({
  id,
  onSuccessHandler,
  isForStaff,
  status,
  staff_id,
}: {
  staff_id: string;
  id: string;
  onSuccessHandler?(): any;
  isForStaff: boolean;
  status: LeaveRequestStatusEnum;
}) => {
  const {
    handlers: {
      editDetailsHandler,
      getDetailsHandler: getStudentLeaveDetailsHandler,
      getListsHandler: getStudentLeaveListHandler,
    },
  } = useContext(StudentLeaveRequestContext);

  const {
    declineApproveRequestHandler,
    handlers: {
      getDetailsHandler: getStaffLeaveDetailsHandler,
      getListsHandler: getStaffLeaveListHandler,
    },
  } = useContext(StaffLeaveRequestContext);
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
          getStaffLeaveDetailsHandler(values?.id);
          getStaffLeaveListHandler();

          typeof onSuccessHandler == "function" && onSuccessHandler();
        },
      });
    } else {
      editDetailsHandler(payload, null, {
        onSuccess() {
          setDeclineOpen(false);
          getStudentLeaveDetailsHandler(values?.id);
          getStudentLeaveListHandler();
          typeof onSuccessHandler == "function" && onSuccessHandler();
        },
      });
    }
  };
  // cannot change own request
  if (
    status === LeaveRequestStatusEnum.DECLINED ||
    status === LeaveRequestStatusEnum.APPROVED ||
    (isForStaff && staff_id === entity_id) ||
    !canApprove
  ) {
    return <></>;
  }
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
