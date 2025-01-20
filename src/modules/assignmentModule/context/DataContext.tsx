import React, { createContext, useContext, useState } from "react";

import { FormikHelpers } from "formik";
import { Outlet, useNavigate } from "react-router-dom";
import { Api } from "services";

import { apiUrl } from "utils";
import { AppContext } from "context";
import {
  AssignmentInterface,
  AssignmentStatusEnum,
  HandlerCallbackInterface,
  RoleTypeEnum,
} from "interfaces";
import moment from "moment";
import { useAuthorizationHook, useConfirmHook } from "hooks";
import { PageLinks } from "routes";
import { number, string } from "yup";

interface ContextInterface {
  isLoading: boolean;
  assignments: AssignmentInterface[];
  isDetailsLoading: boolean;
  assignmentDetails: AssignmentInterface;
  handlers: {
    getAssignmentDetailsHandler(itemID: string, query?: any): Promise<any>;
    toggleSubmissionAfterDeadlineHandler(
      itemID: string,
      status: number,
      callback?: HandlerCallbackInterface,
    ): Promise<any>;
    getAssignmentHandler(query: any): Promise<any>;
    editAssignmentHandler(
      value: any,
      actions?: FormikHelpers<AssignmentInterface>,
      callback?: HandlerCallbackInterface,
    ): Promise<any>;
    deleteAssignmentHandler(
      itemID: string,
      callback?: HandlerCallbackInterface,
    ): Promise<any>;
    checkAssignmentHandler(
      payload: any,
      callback?: HandlerCallbackInterface,
    ): Promise<any>;
    submitAssignmentHandler(
      payload: any,
      callback?: HandlerCallbackInterface,
    ): Promise<any>;
  };
}

export const AssignmentContext = createContext<ContextInterface>({
  isDetailsLoading: false,
  assignmentDetails: undefined,
  isLoading: false,
  assignments: [],
  handlers: {
    getAssignmentDetailsHandler: async (itemID, query) => {},
    getAssignmentHandler: async (query) => {},
    async editAssignmentHandler(values, actions, callback) {},
    async deleteAssignmentHandler(itemID, callback) {},
    async checkAssignmentHandler(payload, callback) {},
    async submitAssignmentHandler(payload, callback) {},
    async toggleSubmissionAfterDeadlineHandler(
      itemID: string,
      status: number,
      callback?: HandlerCallbackInterface,
    ) {},
  },
});

const DataContextProvider = () => {
  const { getApi, postApi, putApi, deleteApi } = Api();
  const {
    state: { profileDetails },
    handlers: { setSuccessState, setErrorState, setLoadingState },
  } = useContext(AppContext);
  const { checkRoleType } = useAuthorizationHook();
  const isStudent = checkRoleType(RoleTypeEnum.STUDENT);
  const { confirm } = useConfirmHook();
  const navigate = useNavigate();
  const [isLoading, setLoading] = useState(false);
  const [isDetailsLoading, setDetailsLoading] = useState(false);

  const [assignments, setAssignments] = useState([]);
  const [assignmentDetails, setAssignmentDetails] =
    useState<AssignmentInterface>(null);

  const dataHandlers = {
    getAssignmentHandler: async (query) => {
      try {
        setLoading(true);
        const res = await getApi(
          isStudent
            ? apiUrl?.assignment?.get_student_assignments
            : apiUrl.assignment.get_assignments,
          query,
        );
        setAssignments(res?.data);
      } catch (err) {
        setErrorState(
          true,
          typeof err?.message === "string" ? err?.message : "Server error",
        );
      } finally {
        setLoading(false);
      }
    },
    async getAssignmentDetailsHandler(item_id: string, query?: any) {
      try {
        setDetailsLoading(true);
        let res = await getApi(apiUrl.assignment.get_details(item_id), query);
        let data = res?.data;
        if (typeof data?.file === "string") {
          data.file = JSON.parse(data?.file);
        }
        setAssignmentDetails(data);
      } catch (err) {
        setErrorState(
          true,
          typeof err?.message === "string"
            ? err?.message
            : "Cannot get details",
        );
      } finally {
        setDetailsLoading(false);
      }
    },
    editAssignmentHandler: async (
      values,
      actions: FormikHelpers<AssignmentInterface>,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        setLoadingState(true);
        const isEdit = values?.id;
        let res, message;
        let payload = { ...values };
        if (payload?.due_date) {
          let fullDate = `${values?.due_date} ${values?.time}`;
          payload.due_date = moment(fullDate).format("YYYY-MM-DD hh:mm:ss");
        }
        if (payload?.time) {
          delete payload["time"];
        }
        if (!payload?.point) {
          delete payload["point"];
        }
        if (!payload?.link) {
          delete payload["link"];
        }
        if (isEdit) {
          res = await putApi(apiUrl.assignment.put_edit(isEdit), payload);
          message = "Assignment updated successfully";
        } else {
          res = await postApi(apiUrl.assignment.post_add, payload);
          message = "Assignment added successfully";
        }
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, message);
        navigate(PageLinks.assignments.listAssignment);
      } catch (err) {
        if (typeof err?.message === "object") {
          Object.keys(err?.message).map((e) => {
            actions?.setFieldError(e, err?.message[e]?.join(","));
          });
        }
        setErrorState(
          true,
          typeof err?.message === "string" ? err?.message : "Validation error",
        );
      } finally {
        setLoadingState(false);
      }
    },
    deleteAssignmentHandler: async (
      itemsID: string,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        const isConfirm = await confirm(
          "Are you sure you want to delete this assignment?",
        );
        if (!isConfirm) {
          return;
        }
        setLoadingState(true);
        let res = await deleteApi(apiUrl.assignment.delete_assignment(itemsID));

        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, "Assignment deleted successfully");
      } catch (err) {
        setErrorState(true, err?.message);
        if (typeof callback.onError === "function") {
          await callback.onError(err);
        }
      } finally {
        setLoadingState(false);
      }
    },
    checkAssignmentHandler: async (
      payload: any,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        setLoadingState(true);
        let res: any = await postApi(
          apiUrl.assignment.post_check(payload?.id),
          {
            ...payload,
          },
        );
        if (payload?.id) {
          let details: AssignmentInterface = { ...assignmentDetails };
          let tempAssignments = [...details?.student_assignment];
          let index = tempAssignments?.findIndex((e) => e?.id == payload?.id);
          if (index > -1) {
            tempAssignments[index] = {
              ...tempAssignments[index],
              status: payload?.status,
              point: payload?.point,
              remarks: payload?.remarks,
              checked: {
                name: profileDetails?.name,
                approved_on: moment().format("YYYY-MM-DD hh:mm:ss"),
              },
            };
            details.student_assignment = tempAssignments;
            setAssignmentDetails(details);
          }
        }

        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, res?.message);
      } catch (err) {
        setErrorState(true, err?.message);
        if (typeof callback.onError === "function") {
          await callback.onError(err);
        }
      } finally {
        setLoadingState(false);
      }
    },
    toggleSubmissionAfterDeadlineHandler: async (
      itemID: string,
      status: number,
      callback?: HandlerCallbackInterface,
    ) => {
      try {
        setLoadingState(true);
        let res: any = await postApi(apiUrl.assignment.post_check(itemID), {
          allow_submission_after_deadline: status,
        });
        if (itemID) {
          let details: AssignmentInterface = { ...assignmentDetails };
          let tempAssignments = [...details?.student_assignment];
          let index = tempAssignments?.findIndex((e) => e?.id == itemID);
          if (index > -1) {
            tempAssignments[index] = {
              ...tempAssignments[index],
              allow_submission_after_deadline: status,
            };
            details.student_assignment = tempAssignments;
            setAssignmentDetails(details);
          }
        }

        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, res?.message);
      } catch (err) {
        setErrorState(true, err?.message);
        if (typeof callback.onError === "function") {
          await callback.onError(err);
        }
      } finally {
        setLoadingState(false);
      }
    },
    submitAssignmentHandler: async (
      payload: any,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        setLoadingState(true);
        let res: any = await postApi(
          apiUrl.assignment.post_submit_assignment(payload?.id),
          {
            ...payload,
          },
        );
        if (payload?.id) {
          let details: AssignmentInterface = { ...assignmentDetails };
          let tempAssignments = [...details?.student_assignment];
          let index = tempAssignments?.findIndex((e) => e?.id == payload?.id);
          if (index > -1) {
            tempAssignments[index] = {
              ...tempAssignments[index],
              description: payload?.description,
              file: payload?.file,
              status: AssignmentStatusEnum.SUBMITTED,
              submitted_date: moment().format("YYYY-MM-DD hh:mm:ss"),
            };
            details.student_assignment = tempAssignments;
            setAssignmentDetails(details);
          }
        }

        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, res?.message);
      } catch (err) {
        setErrorState(true, err?.message);
        if (typeof callback.onError === "function") {
          await callback.onError(err);
        }
      } finally {
        setLoadingState(false);
      }
    },
  };

  const contextValues = {
    isLoading,
    isDetailsLoading,
    assignmentDetails,
    assignments,
    handlers: dataHandlers,
  };

  return (
    <AssignmentContext.Provider value={contextValues}>
      <Outlet />
    </AssignmentContext.Provider>
  );
};

export default DataContextProvider;
