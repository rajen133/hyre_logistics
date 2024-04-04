import React, { useContext, useEffect, useMemo, useState } from "react";
import {
  DocumentViewCard,
  MyButton,
  MyTextAreaInput,
  MyUploadFile,
  NameValueComponent,
} from "components";
import moment from "moment";
import { Form, Formik } from "formik";
import { useParams } from "react-router-dom";
import {
  AssignmentStatusEnum,
  IconTypeEnum,
  ParamsStringEnum,
  QueryStringEnum,
  StudentAssignmentInterface,
} from "interfaces";
import { AssignmentContext } from "../context";
import { decodeAssignmentStatusHandler } from "../helpers";
import { usePageQueryHook } from "hooks";
import { PageLinks } from "routes";

function MyAssignmentTab() {
  const params = useParams<ParamsStringEnum>();
  const id = params?.id;
  const {
    assignmentDetails,
    isDetailsLoading,
    handlers: { getAssignmentDetailsHandler },
  } = useContext(AssignmentContext);
  const { navigateWithReturnURL } = usePageQueryHook();
  const [showSubmissionForm, setShowSubmissionForm] = useState(false);
  const myAssignment = useMemo(() => {
    if (assignmentDetails?.student_assignment?.length > 0) {
      return assignmentDetails?.student_assignment[0];
    }
    return null;
  }, [assignmentDetails]);
  const isDateExpired = new Date(assignmentDetails?.due_date) < new Date();
  const canSubmitAssignment = (() => {
    if (isDateExpired && !myAssignment?.allow_submission_after_deadline) {
      return false;
    }
    return (
      myAssignment?.status === AssignmentStatusEnum.PENDING ||
      myAssignment?.status === AssignmentStatusEnum.REDO ||
      myAssignment?.status === AssignmentStatusEnum.SUBMITTED
    );
  })();
  const showSubmissionBlockMessage = (() => {
    if (
      !canSubmitAssignment &&
      (myAssignment?.status === AssignmentStatusEnum.PENDING ||
        myAssignment?.status == AssignmentStatusEnum.REDO)
    )
      return true;
  })();

  useEffect(() => {
    if (
      myAssignment?.status === AssignmentStatusEnum.PENDING &&
      canSubmitAssignment
    ) {
      setShowSubmissionForm(true);
    }
  }, [myAssignment, canSubmitAssignment]);
  const { text, color } = decodeAssignmentStatusHandler(myAssignment?.status);
  const onRefreshHandler = () => {
    getAssignmentDetailsHandler(id, { with_submission: true });
  };
  const Details = {
    Status: (
      <div
        className={"px-2 rounded-sm"}
        style={{ backgroundColor: color, color: "white" }}
      >
        {text}
      </div>
    ),
    Point: `${
      myAssignment?.point
        ? `${myAssignment?.point} / ${assignmentDetails?.point}`
        : "Not graded"
    }`,
    "Due date": (
      <span
        className={`${
          isDateExpired &&
          myAssignment?.status !== AssignmentStatusEnum.DONE &&
          "text-red-500"
        }`}
      >
        {`${
          assignmentDetails?.due_date
            ? moment(assignmentDetails?.due_date).format("YYYY-MM-DD hh:mm A")
            : "-"
        }`}
      </span>
    ),
    "Submitted date": myAssignment?.submitted_date
      ? moment(myAssignment?.submitted_date).format("YYYY-MM-DD hh:mm A")
      : "-",
    "Checked by": myAssignment?.checked?.name || "-",
    "Checked on": myAssignment?.checked?.approved_on
      ? moment(myAssignment?.checked?.approved_on).format("YYYY-MM-DD hh:mm A")
      : "-",
  };
  if (isDetailsLoading) {
    return <div className={"text-center text-[14px] "}>Loading...</div>;
  }
  if (!isDetailsLoading && !myAssignment) {
    return (
      <div className={"text-center text-[14px] "}>
        Assignment not found. Something went wrong.
      </div>
    );
  }
  return (
    <>
      <div>
        <MyButton
          onClick={onRefreshHandler}
          iconType={IconTypeEnum.REFRESH}
          size={"sm"}
          colorType={"white"}
          name={"Refresh"}
        />
      </div>
      <div className={"grid grid-cols-2 gap-10"}>
        <div>
          <div className={"flex flex-col gap-2"}>
            <div className={"border-[1px] rounded-md"}>
              {Object.keys(Details)?.map((e, key) => {
                const isLast = key !== Object.keys(Details)?.length - 1;
                return (
                  <div
                    key={key}
                    className={`grid grid-cols-5 items-center py-2 px-2 text-[14px] ${
                      isLast && "border-b-[1px]"
                    }`}
                  >
                    <span className={"col-span-2"}>{e}</span>
                    <div className={"flex items-start col-span-3"}>
                      {Details?.[e]}
                    </div>
                  </div>
                );
              })}
            </div>
            {assignmentDetails?.allow_publish_to_forum ? (
              <>
                {assignmentDetails?.query_id ? (
                  <div>
                    <MyButton
                      onClick={() =>
                        navigateWithReturnURL(
                          PageLinks.forum.details(assignmentDetails?.query_id),
                        )
                      }
                      size={"sm"}
                      isOutline
                      name={"Visit forum"}
                      iconType={IconTypeEnum.FORUM}
                    />
                  </div>
                ) : (
                  <div>
                    <MyButton
                      onClick={() =>
                        navigateWithReturnURL(
                          PageLinks.forum.create,
                          null,
                          `${QueryStringEnum.ASSIGNMENT_ID}=${myAssignment?.assignment_id}`,
                        )
                      }
                      size={"sm"}
                      isOutline
                      name={"Publish to forum"}
                      iconType={IconTypeEnum.FORUM}
                    />
                  </div>
                )}
              </>
            ) : (
              <></>
            )}
          </div>
        </div>
        <div>
          <div
            className={"flex flex-col gap-5 bg-white shadow-md rounded-md  p-5"}
          >
            <div className={"font-bold text-[18px] border-b-[1px] pb-2"}>
              Assignment Submission
            </div>
            {showSubmissionForm ? (
              <SubmissionForm
                canSubmitAssignment={canSubmitAssignment}
                closeSubmissionFormHandler={() => setShowSubmissionForm(false)}
                details={myAssignment}
              />
            ) : (
              <SubmissionDetails
                canSubmitAssignment={canSubmitAssignment}
                showSubmissionFormHandler={() => setShowSubmissionForm(true)}
                details={myAssignment}
              />
            )}
          </div>
          {showSubmissionBlockMessage && (
            <div
              className={
                "mt-2 bg-red-100 p-2 rounded-md text-red-500 text-[14px] text-justify "
              }
            >
              The submission of this assignment is disabled due to the
              submission policy. If you think it's not for you please get in
              touch with your teacher.
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function SubmissionDetails({
  details,
  showSubmissionFormHandler,
  canSubmitAssignment,
}: {
  details: StudentAssignmentInterface;
  canSubmitAssignment: boolean;
  showSubmissionFormHandler();
}) {
  const haveContent = details?.description || details?.file?.length > 0;
  return (
    <div className={"flex flex-col gap-4"}>
      {haveContent ? (
        <>
          <NameValueComponent
            name={"Description"}
            value={details?.description || "-"}
          />
          {details?.file?.length > 0 && (
            <div className={"flex flex-col gap-2"}>
              <NameValueComponent name={"Attachments"} value={""} />
              <div className={"flex flex-col gap-2"}>
                {details?.file?.map((e, key) => {
                  return (
                    <DocumentViewCard filePath={e} key={key} canDownload />
                  );
                })}
              </div>
            </div>
          )}
        </>
      ) : (
        <div className={"text-center text-[16px]"}>No work attached</div>
      )}

      {canSubmitAssignment && (
        <MyButton
          size={"sm"}
          onClick={showSubmissionFormHandler}
          name={"Resubmit"}
          colorType={"blue"}
        />
      )}
      {details?.remarks && (
        <div className={"flex flex-col gap-1"}>
          <NameValueComponent name={"Assignment Review"} value={""} />
          <div className={"text-[14px] bg-yellow-100 p-2 rounded-md"}>
            {details?.remarks}
          </div>
        </div>
      )}
    </div>
  );
}

function SubmissionForm({
  details,
  closeSubmissionFormHandler,
}: {
  details: StudentAssignmentInterface;
  closeSubmissionFormHandler();
  canSubmitAssignment?: boolean;
}) {
  const {
    handlers: { submitAssignmentHandler },
  } = useContext(AssignmentContext);
  const onSubmitHandler = (values) => {
    submitAssignmentHandler(values, {
      onSuccess() {
        closeSubmissionFormHandler();
      },
    });
  };
  return (
    <div className={"flex flex-col gap-4"}>
      <Formik
        enableReinitialize
        initialValues={{
          id: details?.id,
          description: details?.description || "",
          file: details?.file || [],
        }}
        onSubmit={onSubmitHandler}
      >
        <Form className={"flex flex-col gap-2"}>
          <MyTextAreaInput
            inputSize={"sm"}
            name={"description"}
            label={"Description"}
          />
          <MyUploadFile
            inputSize={"sm"}
            name={"file"}
            documentType={"document"}
            label={"Attachments"}
          />
          <MyButton
            size={"sm"}
            type={"submit"}
            name={"Submit"}
            colorType={"blue"}
          />
        </Form>
      </Formik>
    </div>
  );
}

export default MyAssignmentTab;
