import React, { useContext, useMemo, useState } from "react";
import { Form, Formik } from "formik";
import * as yup from "yup";
import {
  DisplayImageComponent,
  DocumentViewCard,
  FormWrapperComponent,
  MyButton,
  MySelectField,
  MyTextAreaInput,
  MyTextField,
} from "components";
import { getAssignmentOptionsHandler, getFullNameHandler } from "utils";
import {
  AssignmentInterface,
  AssignmentStatusEnum,
  BusinessPermissionEnum,
  StudentAssignmentInterface,
} from "interfaces";

import { AssignmentContext } from "../context";
import { decodeAssignmentStatusHandler } from "../helpers";
import { useAuthorizationHook } from "hooks";

function AssignmentDetailsTab() {
  const { assignmentDetails, isDetailsLoading } = useContext(AssignmentContext);
  const [selectedStudent, setSelectedStudent] = useState("");
  const selectedAssignment = useMemo(() => {
    if (!selectedStudent) return;
    return assignmentDetails?.student_assignment?.find(
      (e) => e?.id == selectedStudent
    );
  }, [selectedStudent]);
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
      className={"grid border-[1px] h-full overflow-y-scroll hideScroll"}
      style={{ gridTemplateColumns: "300px 1fr" }}
    >
      <div className={"border-r-[1px] h-full overflow-y-scroll hideScroll"}>
        <div className={" p-4 font-bold border-b-[1px] h-[10%]"}>
          All Students
        </div>
        <div className={"h-[90%] overflow-y-scroll"}>
          {assignmentDetails?.student_assignment?.map((e, key) => {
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
                  <span className={"text-[16px]"}>{getFullNameHandler(e)}</span>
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
    selectedAssignment?.status
  );
  const StudentDetails = {
    Name: getFullNameHandler(selectedAssignment),
    Status: <span style={{ color }}>{text}</span>,
    Point: selectedAssignment?.point || "-",
    "Submitted date": selectedAssignment?.submitted_date || "-",
    "Checked on": selectedAssignment?.checked_by || "-",
    "Checked by": selectedAssignment?.checked_by || "-",
  };
  const { checkHaveAccess } = useAuthorizationHook();
  const canReview =
    checkHaveAccess(BusinessPermissionEnum.STUDENT_ASSIGNMENT_CHECK) &&
    selectedAssignment?.status !== AssignmentStatusEnum.PENDING;
  return (
    <div className={"flex flex-col gap-5 p-5"}>
      <b className={"text-[18px]"}>Submission Details</b>
      <div className={"grid grid-cols-5 gap-5"}>
        <div className={` col-span-2 text-[14px]`}>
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
            {selectedAssignment?.remarks && (
              <div className={" bg-yellow-100 rounded-md p-2 text-justify"}>
                {selectedAssignment?.remarks}
              </div>
            )}
          </div>
        </div>
        <div className={"col-span-3"}>
          <div className={"flex flex-col gap-1"}>
            {selectedAssignment?.description && (
              <>
                <b>Description</b>
                <div className={"text-[14px] text-justify"}>
                  {selectedAssignment?.description}
                </div>
              </>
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
}: {
  selectedAssignment: StudentAssignmentInterface;
  assignmentDetails: AssignmentInterface;
}) {
  const statusOptions = getAssignmentOptionsHandler();
  const {
    handlers: { checkAssignmentHandler },
  } = useContext(AssignmentContext);
  const onSubmitHandler = (values) => {
    checkAssignmentHandler(values, {
      onSuccess() {},
    });
  };
  const validationSchema = yup.object().shape({
    status: yup.string().required("Status is required"),
    ...(assignmentDetails?.point
      ? {
          point: yup
            .number()
            .min(0, "Invalid point")
            .max(
              assignmentDetails?.point,
              `Point must be less than or equal to ${assignmentDetails?.point}`
            ),
        }
      : {}),
  });
  return (
    <FormWrapperComponent title={"Review"}>
      <Formik
        enableReinitialize
        initialValues={{
          id: selectedAssignment?.id,
          status: selectedAssignment?.status,
          remarks: selectedAssignment?.remarks || "",
          point: selectedAssignment?.point || "",
        }}
        validationSchema={validationSchema}
        onSubmit={onSubmitHandler}
      >
        <Form className={"flex flex-col gap-2"}>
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
        </Form>
      </Formik>
    </FormWrapperComponent>
  );
}

export default AssignmentDetailsTab;
