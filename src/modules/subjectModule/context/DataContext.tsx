import React, { createContext, useContext } from "react";
import { HandlerCallbackInterface, SubjectInterface } from "interfaces";
import { FormikHelpers } from "formik";
import { Outlet } from "react-router-dom";
import { Api } from "services";
import ApiUrl from "utils/apiUrl";
import { AppContext } from "context";

interface ContextInterface {
  handlers: {
    createSubjectHandler(
      values,
      actions?: FormikHelpers<SubjectInterface>,
      callback?: HandlerCallbackInterface
    );
  };
}

export const SubjectContext = createContext<ContextInterface>({
  handlers: {
    createSubjectHandler(values, actions, callback) {},
  },
});

const DataContextProvider = () => {
  const { postApi } = Api();
  const {
    handlers: { setSuccessState, setErrorState },
  } = useContext(AppContext);
  const dataHandlers = {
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
    handlers: dataHandlers,
  };

  return (
    <SubjectContext.Provider value={contextValues}>
      <Outlet />
    </SubjectContext.Provider>
  );
};

export default DataContextProvider;
