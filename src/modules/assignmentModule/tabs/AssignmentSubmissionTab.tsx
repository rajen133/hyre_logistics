import React, { useContext, useMemo, useState } from "react";
import * as yup from "yup";
import { Form, Formik } from "formik";
import { useParams } from "react-router-dom";

import {
  DisplayImageComponent,
  DocumentViewCard,
  FormWrapperComponent,
  MyButton,
  MyCheckInput,
  MySelectField,
  MyTextAreaInput,
  MyTextField,
  NameValueComponent,
} from "components";
import {
  AssignmentInterface,
  AssignmentStatusEnum,
  BusinessPermissionEnum,
  IconTypeEnum,
  ParamsStringEnum,
  StudentAssignmentInterface,
} from "interfaces";
import { useAuthorizationHook } from "hooks";
import {
  getAssignmentOptionsHandler,
  getFullNameHandler,
  searchArrayObjectHandler,
} from "utils";

import { AssignmentContext } from "../context";
import { decodeAssignmentStatusHandler } from "../helpers";
import moment from "moment";

function AssignmentDetailsTab() {
  const params = useParams<ParamsStringEnum>();
  const id = params?.id;
  const {
    assignmentDetails,
    isDetailsLoading,
    handlers: { getAssignmentDetailsHandler },
  } = useContext(AssignmentContext);
  const [selectedStudent, setSelectedStudent] = useState("");
  const [filterStatus, setFilterStatus] = useState();
  const [searchText, setSearchText] = useState("");
  const selectedAssignment = useMemo(() => {
    if (!selectedStudent) return;
    return assignmentDetails?.student_assignment?.find(
      (e) => e?.id == selectedStudent,
    );
  }, [selectedStudent, assignmentDetails]);
  const filteredStudents = useMemo(() => {
    let students = [...(assignmentDetails?.student_assignment || [])];
    if (searchText) {
      students = searchArrayObjectHandler(students, searchText);
    }
    if (typeof filterStatus == "undefined") {
      return students;
    }
    return students?.filter((e) => e?.status == filterStatus);
  }, [filterStatus, assignmentDetails, searchText]);
  const onRefreshHandler = () => {
    getAssignmentDetailsHandler(id, { with_submission: true });
  };
  if (isDetailsLoading) {
    return (
      <div className={"text-center text-gray-400 text-[14px] mt-20"}>
        Loading...
      </div>
    );
  }
  if (!isDetailsLoading && assignmentDetails?.student_assignment?.length < 1) {
    return (
      <div className={"text-center text-gray-400 text-[14px] mt-20"}>
        No submission details.
      </div>
    );
  }
  return (
    <div
      className={"grid border-[1px] h-full gap-4 overflow-y-scroll hideScroll"}
      style={{ gridTemplateColumns: "290px 1fr" }}
    >
      <div className={"border-r-[1px] h-full overflow-y-scroll hideScroll"}>
        <Formik
          initialValues={{ status: String(filterStatus) }}
          onSubmit={() => {}}
        >
          <Form className={"flex flex-col gap-2 border-b-[1px] px-2 py-2 "}>
            <div className={"flex justify-between items-center "}>
              <div>All Students</div>
              <div className={"flex items-center gap-1"}>
                <div className={"w-[120px]"}>
                  <MySelectField
                    inputSize={"sm"}
                    name={"status"}
                    option={{
                      selectOptions: getAssignmentOptionsHandler(),
                      defaultLabel: "Filter",
                      callbackHandler(value) {
                        setFilterStatus(value);
                      },
                    }}
                  />
                </div>

                <MyButton
                  onClick={onRefreshHandler}
                  iconType={IconTypeEnum.REFRESH}
                  type={"button"}
                  colorType={"white"}
                  size={"sm"}
                />
              </div>
            </div>
            <div>
              <MyTextField
                onChangeCallbackHandler={(value) => setSearchText(value)}
                name={"search"}
                inputSize={"sm"}
                placeholder={"Search by name, roll no."}
              />
            </div>
          </Form>
        </Formik>
        <div className={"h-[85%] overflow-y-scroll"}>
          {filteredStudents?.length < 1 && (
            <div className={"text-center mt-5 text-gray-500 text-[14px]"}>
              No Students
            </div>
          )}
          {filteredStudents?.map((e, key) => {
            const isSelected = selectedStudent == e?.id;
            const { color, text } = decodeAssignmentStatusHandler(e?.status);
            return (
              <div
                onClick={() => setSelectedStudent(e?.id)}
                key={key}
                className={`flex items-center cursor-pointer gap-2 p-2 border-b-[1px]  ${
                  isSelected ? "bg-gray-100" : "hover:bg-gray-50"
                }`}
              >
                <DisplayImageComponent name={e?.first_name} />
                <div className={"flex flex-col items-start"}>
                  <span className={"text-[16px]"}>
                    {getFullNameHandler(e)} ({e?.roll_no || "-"})
                  </span>
                  <div>
                    <div
                      style={{ color: color }}
                      className={`text-[10px] rounded-sm`}
                    >
                      {text}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {selectedAssignment && (
        <div className={"h-full overflow-y-scroll"}>
          <SubmissionDetails
            assignmentDetails={assignmentDetails}
            selectedAssignment={selectedAssignment}
          />
        </div>
      )}
    </div>
  );
}

function SubmissionDetails({
  selectedAssignment,
  assignmentDetails,
}: {
  selectedAssignment: StudentAssignmentInterface;
  assignmentDetails: AssignmentInterface;
}) {
  const { text, color } = decodeAssignmentStatusHandler(
    selectedAssignment?.status,
  );
  const isDateExpired = new Date(assignmentDetails?.due_date) < new Date();
  const hideSubmissionDeadline =
    selectedAssignment?.status === AssignmentStatusEnum.DONE ||
    selectedAssignment?.status === AssignmentStatusEnum.REJECTED;
  const StudentDetails = {
    Name: `${getFullNameHandler(selectedAssignment)} ${
      selectedAssignment?.roll_no ? `(${selectedAssignment?.roll_no})` : ""
    }`,
    Status: (
      <div
        className={"px-2 rounded-sm"}
        style={{ backgroundColor: color, color: "white" }}
      >
        {text}
      </div>
    ),
    Point: `${
      selectedAssignment?.point
        ? `${selectedAssignment?.point} / ${assignmentDetails?.point}`
        : "Not graded"
    }`,
    "Due date": (
      <span
        className={`${
          isDateExpired && !hideSubmissionDeadline && "text-red-500"
        }`}
      >
        {`${
          assignmentDetails?.due_date
            ? moment(assignmentDetails?.due_date).format("YYYY-MM-DD hh:mm A")
            : "-"
        }`}
      </span>
    ),
    "Submitted on": selectedAssignment?.submitted_date
      ? moment(selectedAssignment?.submitted_date).format("YYYY-MM-DD hh:mm A")
      : "-",
    "Checked by": selectedAssignment?.checked?.name || "-",
    "Checked on": selectedAssignment?.checked?.approved_on
      ? moment(selectedAssignment?.checked?.approved_on).format(
          "YYYY-MM-DD hh:mm A",
        )
      : "-",
  };
  const { checkHaveAccess } = useAuthorizationHook();
  const canReview =
    checkHaveAccess(BusinessPermissionEnum.STUDENT_ASSIGNMENT_CHECK) &&
    selectedAssignment?.status === AssignmentStatusEnum.SUBMITTED;

  return (
    <div className={"flex flex-col gap-5 mt-2 "}>
      <b className={"text-[18px]"}>Submission Details</b>
      <div className={"grid grid-cols-5 gap-5"}>
        <div className={` col-span-3 text-[14px]`}>
          <div className={"flex flex-col gap-2"}>
            <div className={"border-[1px] rounded-md"}>
              {Object.keys(StudentDetails)?.map((e, key) => {
                const isLast = key !== Object.keys(StudentDetails)?.length - 1;
                return (
                  <div
                    key={key}
                    className={`grid grid-cols-5 items-center py-2 px-2 ${
                      isLast && "border-b-[1px]"
                    }`}
                  >
                    <span className={"col-span-2"}>{e}</span>
                    <div className={"flex items-start col-span-3"}>
                      {StudentDetails?.[e]}
                    </div>
                  </div>
                );
              })}
            </div>

            {!hideSubmissionDeadline && (
              <ReviewComponent
                showDeadlineToggleOnly={true}
                selectedAssignment={selectedAssignment}
                assignmentDetails={assignmentDetails}
              />
            )}
            {selectedAssignment?.remarks && (
              <div>
                <NameValueComponent name={"Assignment Review"} value={""} />
                <div
                  style={{ backgroundColor: color }}
                  className={` rounded-sm p-2 px-4 text-justify text-white`}
                >
                  {selectedAssignment?.remarks}
                </div>
              </div>
            )}
          </div>
        </div>
        <div className={"col-span-2 flex"}>
          <div className={"flex flex-col gap-4 w-full"}>
            {selectedAssignment?.description && (
              <div>
                <b>Description</b>
                <div className={"text-[14px] text-gray-500 text-justify"}>
                  {selectedAssignment?.description}
                </div>
              </div>
            )}
            {selectedAssignment?.file?.length > 0 && (
              <div className={"flex flex-col gap-1"}>
                {selectedAssignment?.file?.map((e, key) => {
                  return (
                    <DocumentViewCard
                      key={key}
                      filePath={e}
                      canDownload={true}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
      {canReview && (
        <div className={"border-[1px] rounded-md px-5"}>
          <ReviewComponent
            assignmentDetails={assignmentDetails}
            selectedAssignment={selectedAssignment}
          />
        </div>
      )}
    </div>
  );
}

function ReviewComponent({
  selectedAssignment,
  assignmentDetails,
  showDeadlineToggleOnly,
}: {
  selectedAssignment: StudentAssignmentInterface;
  assignmentDetails: AssignmentInterface;
  showDeadlineToggleOnly?: boolean;
}) {
  const statusOptions = getAssignmentOptionsHandler(true);
  const {
    handlers: { checkAssignmentHandler },
  } = useContext(AssignmentContext);
  const onSubmitHandler = (values) => {
    let payload = { ...values };
    payload.status = parseInt(payload?.status);
    checkAssignmentHandler(payload, {
      onSuccess() {},
    });
  };
  const validationSchema = yup.object().shape({
    // status: yup.string().required("Status is required"),
    ...(assignmentDetails?.point
      ? {
          point: yup
            .number()
            .min(0, "Invalid point")
            .max(
              assignmentDetails?.point,
              `Point must be less than or equal to ${assignmentDetails?.point}`,
            ),
        }
      : {}),
  });
  return (
    <FormWrapperComponent title={!showDeadlineToggleOnly ? "Review" : ""}>
      <Formik
        enableReinitialize
        initialValues={{
          id: selectedAssignment?.id,
          status: selectedAssignment?.status,
          remarks: selectedAssignment?.remarks || "",
          point: selectedAssignment?.point || "",
          allow_submission_after_deadline:
            selectedAssignment?.allow_submission_after_deadline || 0,
        }}
        validationSchema={validationSchema}
        onSubmit={onSubmitHandler}
      >
        {({ handleSubmit }) => {
          return (
            <Form className={"flex flex-col gap-2"}>
              {showDeadlineToggleOnly ? (
                <MyCheckInput
                  onChangeCallbackHandler={(e) => {
                    handleSubmit();
                  }}
                  label={"Allow submission after deadline"}
                  name={"allow_submission_after_deadline"}
                />
              ) : (
                <>
                  <div className={"grid  gap-2 grid-cols-3 items-start"}>
                    <MySelectField
                      inputSize={"sm"}
                      name={"status"}
                      label={"Status"}
                      isRequired
                      option={{ selectOptions: statusOptions }}
                    />
                    {assignmentDetails?.point && (
                      <MyTextField
                        type={"number"}
                        placeholder={"eg: 50"}
                        inputSize={"sm"}
                        name={"point"}
                        label={"Point"}
                      />
                    )}
                  </div>
                  <MyTextAreaInput
                    inputSize={"sm"}
                    name={"remarks"}
                    label={"Remarks"}
                  />
                  <div>
                    <MyButton size={"sm"} name={"Submit"} type={"submit"} />
                  </div>
                </>
              )}
            </Form>
          );
        }}
      </Formik>
    </FormWrapperComponent>
  );
}

export default AssignmentDetailsTab;
