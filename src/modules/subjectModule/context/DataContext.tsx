import React, { createContext, useContext, useState } from "react";

import { FormikHelpers } from "formik";
import { Outlet } from "react-router-dom";
import { Api } from "services";

import ApiUrl from "utils/apiUrl";
import { AppContext } from "context";
import { HandlerCallbackInterface, SubjectInterface } from "interfaces";

interface ContextInterface {
  isLoading: boolean;
  subjects: SubjectInterface[];
  handlers: {
    getSubjectsHandler();
    createSubjectHandler(
      values,
      actions?: FormikHelpers<SubjectInterface>,
      callback?: HandlerCallbackInterface
    );
  };
}

export const SubjectContext = createContext<ContextInterface>({
  isLoading: false,
  subjects: [],
  handlers: {
    getSubjectsHandler() {},
    createSubjectHandler(values, actions, callback) {},
  },
});

const DataContextProvider = () => {
  const { postApi, getApi } = Api();
  const {
    handlers: { setSuccessState, setErrorState },
  } = useContext(AppContext);
  const [isLoading, setLoading] = useState(false);
  const [subjects, setSubjects] = useState([]);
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
    createSubjectHandler: async (
      values,
      actions: FormikHelpers<SubjectInterface>,
      callback: HandlerCallbackInterface
    ) => {
      try {
        typeof actions?.setSubmitting === "function" &&
          actions?.setSubmitting(true);
        let res = await postApi(ApiUrl.subject.post_addSubject, values);
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, "Subject added successfully");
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
  };

  const contextValues = {
    isLoading,
    subjects,
    handlers: dataHandlers,
  };

  return (
    <SubjectContext.Provider value={contextValues}>
      <Outlet />
    </SubjectContext.Provider>
  );
};

export default DataContextProvider;
