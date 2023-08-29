import React, { createContext, useContext } from "react";

import { FormikHelpers } from "formik";
import { Outlet } from "react-router-dom";
import { Api } from "services";

import ApiUrl from "utils/apiUrl";
import { AppContext } from "context";
import { HandlerCallbackInterface, StudentInterface } from "interfaces";

interface ContextInterface {
  handlers: {
    editStudentHandler(
      values,
      actions?: FormikHelpers<StudentInterface>,
      callback?: HandlerCallbackInterface
    );
  };
}

export const StudentContext = createContext<ContextInterface>({
  handlers: {
    editStudentHandler(values, actions, callback) {},
  },
});

const DataContextProvider = () => {
  const { postApi } = Api();
  const {
    handlers: { setSuccessState, setErrorState, setLoadingState },
  } = useContext(AppContext);

  const dataHandlers = {
    editStudentHandler: async (
      values,
      actions: FormikHelpers<StudentInterface>,
      callback: HandlerCallbackInterface
    ) => {
      try {
        setLoadingState(true);
        const isEdit = values?.id;
        let res, message;
        res = await postApi(ApiUrl.student.post_addStudent, values);
        message = "Student added successfully";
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
    handlers: dataHandlers,
  };

  return (
    <StudentContext.Provider value={contextValues}>
      <Outlet />
    </StudentContext.Provider>
  );
};

export default DataContextProvider;
