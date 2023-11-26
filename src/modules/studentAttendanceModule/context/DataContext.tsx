import React, { createContext, useContext, useState } from "react";

import { Api } from "services";
import { apiUrl } from "utils";
import { AppContext } from "context";
import { FormikHelpers } from "formik";
import { Outlet } from "react-router-dom";

import {
  HandlerCallbackInterface,
  StudentAttendanceInterface,
  StudentInterface,
} from "interfaces";

interface ContextInterface {
  isDetailsLoading: boolean;
  students: StudentInterface[];
  details: StudentAttendanceInterface[];
  handlers: {
    getDetailsHandler(query);
    editDetailsHandler(
      values,
      actions?: FormikHelpers<StudentAttendanceInterface>,
      callback?: HandlerCallbackInterface
    );
  };
}

export const DataContext = createContext<ContextInterface>({
  isDetailsLoading: false,
  details: [],
  students: [],
  handlers: {
    getDetailsHandler(query) {},
    editDetailsHandler(values, actions, callback) {},
  },
});

const DataContextProvider = () => {
  const { postApi, getApi } = Api();
  const {
    handlers: { setSuccessState, setErrorState, setLoadingState },
  } = useContext(AppContext);
  const [isDetailsLoading, setDetailsLoading] = useState(false);
  const [details, setDetails] = useState([]);
  const [students, setStudents] = useState([]);

  const dataHandlers = {
    getDetailsHandler: async (query) => {
      try {
        setDetailsLoading(true);
        setDetails([]);
        setStudents([]);
        let attendanceRes = await getApi(
          apiUrl.studentAttendance.get_lists,
          query
        );
        let studentRes = await getApi(apiUrl.student.get_students, query);
        setDetails(attendanceRes?.data || []);
        setStudents(studentRes?.data || []);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setDetailsLoading(false);
      }
    },
    editDetailsHandler: async (
      values,
      actions: FormikHelpers<StudentAttendanceInterface>,
      callback: HandlerCallbackInterface
    ) => {
      try {
        setLoadingState(true);
        const isEdit = values?.id;
        let res, message;
        const payload = { ...values };

        res = await postApi(apiUrl.studentAttendance.post_add, payload);
        message = "Attendance recorded successfully";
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
        setLoadingState(false);
      }
    },
  };

  const contextValues = {
    isDetailsLoading,
    details,
    students,
    handlers: dataHandlers,
  };

  return (
    <DataContext.Provider value={contextValues}>
      <Outlet />
    </DataContext.Provider>
  );
};

export default DataContextProvider;
