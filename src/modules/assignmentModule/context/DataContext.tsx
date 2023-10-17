import React, { createContext, useContext, useState } from "react";

import { FormikHelpers } from "formik";
import { Outlet } from "react-router-dom";
import { Api } from "services";

import ApiUrl from "utils/apiUrl";
import { AppContext } from "context";
import { AssignmentInterface, HandlerCallbackInterface } from "interfaces";
import moment from "moment";

interface ContextInterface {
  isLoading: boolean;
  assignments: AssignmentInterface[];
  isDetailsLoading: boolean;
  assignmentDetails: AssignmentInterface;
  handlers: {
    getAssignmentHandler(query);
    editAssignmentHandler(
      values,
      actions?: FormikHelpers<AssignmentInterface>,
      callback?: HandlerCallbackInterface
    );
  };
}

export const AssignmentContext = createContext<ContextInterface>({
  isDetailsLoading: false,
  assignmentDetails: undefined,
  isLoading: false,
  assignments: [],
  handlers: {
    getAssignmentHandler(query) {},
    editAssignmentHandler(values, actions, callback) {},
  },
});

const DataContextProvider = () => {
  const { getApi, postApi, putApi } = Api();
  const {
    handlers: { setSuccessState, setErrorState },
  } = useContext(AppContext);
  const [isLoading, setLoading] = useState(false);
  const [isDetailsLoading, setDetailsLoading] = useState(false);

  const [assignments, setAssignments] = useState([]);
  const [assignmentDetails, setAssignmentDetails] = useState();

  const dataHandlers = {
    getAssignmentHandler: async (query) => {
      try {
        setLoading(true);
        const res = await getApi(ApiUrl.assignment.post_add, query);
        setAssignments(res?.data);
      } catch (err) {
        setErrorState(
          true,
          typeof err?.message === "string" ? err?.message : "Server error"
        );
      } finally {
        setLoading(false);
      }
    },
    editAssignmentHandler: async (
      values,
      actions: FormikHelpers<AssignmentInterface>,
      callback: HandlerCallbackInterface
    ) => {
      try {
        typeof actions?.setSubmitting === "function" &&
          actions?.setSubmitting(true);
        const isEdit = values?.id;
        let res, message;
        let payload = { ...values };
        if (payload?.due_date) {
          payload.due_date = moment(payload?.due_date).format(
            "YYYY-MM-DD hh:mm:ss"
          );
        }
        if (isEdit) {
          res = await putApi(ApiUrl.assignment.put_edit(isEdit), payload);
          message = "Assignment updated successfully";
        } else {
          res = await postApi(ApiUrl.assignment.post_add, payload);
          message = "Assignment added successfully";
        }
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, message);
      } catch (err) {
        if (typeof err?.message === "object") {
          Object.keys(err?.message).map((e) => {
            actions?.setFieldError(e, err?.message[e]?.join(","));
          });
        }
        setErrorState(
          true,
          typeof err?.message === "string" ? err?.message : "Validation error"
        );
      } finally {
        typeof actions?.setSubmitting === "function" &&
          actions?.setSubmitting(false);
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
