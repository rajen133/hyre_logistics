import React, { createContext, useContext, useState } from "react";

import { FormikHelpers } from "formik";
import { Outlet } from "react-router-dom";
import { Api } from "services";

import ApiUrl from "utils/apiUrl";
import { AppContext } from "context";
import { HandlerCallbackInterface, SubjectInterface } from "interfaces";
import useConfirm from "hooks/useConfirmHook";

interface ContextInterface {
  isLoading: boolean;
  isDetailsLoading: boolean;

  subjects: SubjectInterface[];
  subjectDetails: SubjectInterface;

  handlers: {
    getSubjectsHandler();
    getSubjectDetailsHandler(itemId: string);
    setPriorityHandler(values: any, callback?: HandlerCallbackInterface);
    editSubjectHandler(
      values,
      actions?: FormikHelpers<SubjectInterface>,
      callback?: HandlerCallbackInterface
    );
    deleteSubjectHandler(itemID: string, callback?: HandlerCallbackInterface);
  };
}

export const SubjectContext = createContext<ContextInterface>({
  isLoading: false,
  isDetailsLoading: false,
  subjects: [],
  subjectDetails: undefined,
  handlers: {
    getSubjectsHandler() {},
    getSubjectDetailsHandler(itemId: string) {},
    setPriorityHandler(values, callback) {},
    editSubjectHandler(values, actions, callback) {},
    deleteSubjectHandler(itemID, callback) {},
  },
});

const DataContextProvider = () => {
  const { postApi, getApi, putApi, deleteApi } = Api();
  const { confirm } = useConfirm();
  const {
    handlers: { setSuccessState, setErrorState, setLoadingState },
  } = useContext(AppContext);
  const [isLoading, setLoading] = useState(false);
  const [isDetailsLoading, setDetailsLoading] = useState(false);

  const [subjects, setSubjects] = useState([]);
  const [subjectDetails, setSubjectDetails] = useState(undefined);

  const dataHandlers = {
    async getSubjectsHandler() {
      try {
        setLoading(true);
        let res = await getApi(ApiUrl.subject.get_subjects);
        setSubjects(res.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoading(false);
      }
    },
    async getSubjectDetailsHandler(itemId) {
      try {
        setDetailsLoading(true);
        setSubjectDetails(undefined);
        let res = await getApi(ApiUrl.subject.get_subjectDetails(itemId));
        setSubjectDetails(res.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setDetailsLoading(false);
      }
    },
    setPriorityHandler: async (values, callback: HandlerCallbackInterface) => {
      try {
        let res = await postApi(ApiUrl.subject.post_setPriority, values);
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
      } catch (err) {
        if (typeof callback.onError === "function") {
          await callback.onError(err);
        }
      } finally {
      }
    },
    editSubjectHandler: async (
      values,
      actions: FormikHelpers<SubjectInterface>,
      callback: HandlerCallbackInterface
    ) => {
      try {
        typeof actions?.setSubmitting === "function" &&
          actions?.setSubmitting(true);
        const isEdit = values?.id;
        let res, message;
        if (isEdit) {
          res = await putApi(ApiUrl.subject.put_editSubject(isEdit), values);
          message = "Subject updated successfully";
        } else {
          res = await postApi(ApiUrl.subject.post_addSubject, values);
          message = "Subject added successfully";
        }
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, message);
      } catch (err) {
        if (err?.message?.code && err?.message?.code?.length > 0) {
          const message = err?.message?.code[0];
          setErrorState(true, message);
          actions?.setFieldError("code", message);
        } else {
          setErrorState(true, err?.message);
        }
        if (typeof callback.onError === "function") {
          await callback.onError(err);
        }
      } finally {
        typeof actions?.setSubmitting === "function" &&
          actions?.setSubmitting(false);
      }
    },
    deleteSubjectHandler: async (
      itemsID: string,
      callback: HandlerCallbackInterface
    ) => {
      try {
        const isConfirm = await confirm(
          "Are you sure you want to delete this Subject?"
        );
        if (!isConfirm) {
          return;
        }
        setLoadingState(true);
        let res = await deleteApi(ApiUrl.subject.delete_subject(itemsID));

        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, "Subject deleted successfully");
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
    subjects,
    subjectDetails,
    handlers: dataHandlers,
  };

  return (
    <SubjectContext.Provider value={contextValues}>
      <Outlet />
    </SubjectContext.Provider>
  );
};

export default DataContextProvider;
