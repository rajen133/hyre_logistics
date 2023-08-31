import React, { createContext, useContext, useState } from "react";

import { FormikHelpers } from "formik";
import { Outlet } from "react-router-dom";
import { Api } from "services";

import ApiUrl from "utils/apiUrl";
import { AppContext } from "context";
import { HandlerCallbackInterface, StudentInterface } from "interfaces";

interface ContextInterface {
  students: StudentInterface[];
  isLoading: boolean;
  handlers: {
    getStudentsHandler(query?: any);
    editStudentHandler(
      values,
      actions?: FormikHelpers<StudentInterface>,
      callback?: HandlerCallbackInterface
    );
  };
}

export const StudentContext = createContext<ContextInterface>({
  students: [],
  isLoading: false,
  handlers: {
    getStudentsHandler() {},
    editStudentHandler(values, actions, callback) {},
  },
});

const DataContextProvider = () => {
  const { postApi, getApi } = Api();
  const [students, setStudents] = useState([]);
  const [isLoading, setLoading] = useState(false);
  const {
    handlers: { setSuccessState, setErrorState, setLoadingState },
  } = useContext(AppContext);

  const dataHandlers = {
    async getStudentsHandler(query?: any) {
      try {
        setLoading(true);
        const res = await getApi(ApiUrl.student.get_students, {
          ...query,
        });
        setStudents(res?.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoading(false);
      }
    },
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
        typeof actions?.setSubmitting === "function" &&
          actions?.setSubmitting(false);
        setLoadingState(false);
      }
    },
  };

  const contextValues = {
    isLoading,
    students,
    handlers: dataHandlers,
  };

  return (
    <StudentContext.Provider value={contextValues}>
      <Outlet />
    </StudentContext.Provider>
  );
};

export default DataContextProvider;
