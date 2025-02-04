import React, { createContext, useContext, useState } from "react";

import { Api } from "services";
import { apiUrl } from "utils";
import { AppContext } from "context";
import { FormikHelpers } from "formik";

import {
  HandlerCallbackInterface,
  AttendanceInterface,
  StudentInterface,
} from "interfaces";

interface ContextInterface {
  isDetailsLoading: boolean;
  isLoading: boolean;
  lists: AttendanceInterface[];
  students: StudentInterface[];
  details: AttendanceInterface[];
  handlers: {
    getListHandler(query: any): Promise<any>;
    getDetailsHandler(query: any): Promise<any>;
    editDetailsHandler(
      values: any,
      actions?: FormikHelpers<AttendanceInterface>,
      callback?: HandlerCallbackInterface,
    ): Promise<any>;
  };
}

export const AttendanceDataContext = createContext<ContextInterface>({
  isDetailsLoading: false,
  details: [],
  students: [],
  lists: [],
  isLoading: false,
  handlers: {
    async getListHandler(query: any) {},
    async getDetailsHandler(query) {},
    async editDetailsHandler(values, actions, callback) {},
  },
});

const AttendanceDataContextProvider = ({ children }) => {
  const { postApi, getApi } = Api();
  const {
    handlers: { setSuccessState, setErrorState, setLoadingState },
  } = useContext(AppContext);
  const [isDetailsLoading, setDetailsLoading] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const [lists, setLists] = useState([]);

  const [details, setDetails] = useState([]);
  const [students, setStudents] = useState([]);

  const dataHandlers = {
    getListHandler: async (query: any) => {
      try {
        setLoading(true);
        setLists([]);
        let attendanceRes = await getApi(
          apiUrl.studentAttendance.get_lists,
          query,
        );
        setLists(attendanceRes?.data || []);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoading(false);
      }
    },
    getDetailsHandler: async (query: any) => {
      try {
        setDetailsLoading(true);
        setDetails([]);
        setStudents([]);
        let attendanceRes = await getApi(
          apiUrl.studentAttendance.get_lists,
          query,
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
      actions: FormikHelpers<AttendanceInterface>,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        setLoadingState(true);
        const payload = { ...values };

        const res = await postApi(apiUrl.studentAttendance.post_add, payload);
        const message = "Attendance recorded successfully";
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
          typeof err?.message === "string" ? err?.message : "Validation error",
        );
      } finally {
        setLoadingState(false);
      }
    },
  };

  const contextValues = {
    isDetailsLoading,
    details,
    isLoading,
    lists,
    students,
    handlers: dataHandlers,
  };

  return (
    <AttendanceDataContext.Provider value={contextValues}>
      {children}
    </AttendanceDataContext.Provider>
  );
};

export default AttendanceDataContextProvider;
