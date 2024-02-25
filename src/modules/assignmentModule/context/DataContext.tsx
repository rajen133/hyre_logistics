import React, { createContext, useContext, useState } from "react";

import { FormikHelpers } from "formik";
import { Outlet, useNavigate } from "react-router-dom";
import { Api } from "services";

import { apiUrl } from "utils";
import { AppContext } from "context";
import { AssignmentInterface, HandlerCallbackInterface } from "interfaces";
import moment from "moment";
import { useConfirmHook } from "hooks";
import { PageLinks } from "routes";

interface ContextInterface {
  isLoading: boolean;
  assignments: AssignmentInterface[];
  isDetailsLoading: boolean;
  assignmentDetails: AssignmentInterface;
  handlers: {
    getAssignmentDetailsHandler(itemID: string, query?: any);
    getAssignmentHandler(query);
    editAssignmentHandler(
      values,
      actions?: FormikHelpers<AssignmentInterface>,
      callback?: HandlerCallbackInterface
    );
    deleteAssignmentHandler(
      itemID: string,
      callback?: HandlerCallbackInterface
    );
    checkAssignmentHandler(payload: any, callback?: HandlerCallbackInterface);
  };
}

export const AssignmentContext = createContext<ContextInterface>({
  isDetailsLoading: false,
  assignmentDetails: undefined,
  isLoading: false,
  assignments: [],
  handlers: {
    getAssignmentDetailsHandler(itemID, query) {},
    getAssignmentHandler(query) {},
    editAssignmentHandler(values, actions, callback) {},
    deleteAssignmentHandler(itemID, callback) {},
    checkAssignmentHandler(payload, callback) {},
  },
});

const DataContextProvider = () => {
  const { getApi, postApi, putApi, deleteApi } = Api();
  const {
    handlers: { setSuccessState, setErrorState, setLoadingState },
  } = useContext(AppContext);
  const { confirm } = useConfirmHook();
  const navigate = useNavigate();
  const [isLoading, setLoading] = useState(false);
  const [isDetailsLoading, setDetailsLoading] = useState(false);

  const [assignments, setAssignments] = useState([]);
  const [assignmentDetails, setAssignmentDetails] = useState();

  const dataHandlers = {
    getAssignmentHandler: async (query) => {
      try {
        setLoading(true);
        const res = await getApi(apiUrl.assignment.get_assignments, query);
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
          typeof err?.message === "string" ? err?.message : "Cannot get details"
        );
      } finally {
        setDetailsLoading(false);
      }
    },
    editAssignmentHandler: async (
      values,
      actions: FormikHelpers<AssignmentInterface>,
      callback: HandlerCallbackInterface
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
          typeof err?.message === "string" ? err?.message : "Validation error"
        );
      } finally {
        setLoadingState(false);
      }
    },
    deleteAssignmentHandler: async (
      itemsID: string,
      callback: HandlerCallbackInterface
    ) => {
      try {
        const isConfirm = await confirm(
          "Are you sure you want to delete this assignment?"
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
      callback: HandlerCallbackInterface
    ) => {
      try {
        setLoadingState(true);
        let res: any = await postApi(
          apiUrl.assignment.post_check(payload?.id),
          {
            ...payload,
          }
        );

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
