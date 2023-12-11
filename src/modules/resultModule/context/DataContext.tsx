import React, { createContext, useContext, useState } from "react";

import { FormikHelpers } from "formik";
import { Outlet } from "react-router-dom";
import { Api } from "services";
import { apiUrl } from "utils";
import { AppContext } from "context";
import {
  GradeExamInterface,
  HandlerCallbackInterface,
  ResultsInterface,
  StudentInterface,
} from "interfaces";

interface ContextInterface {
  isLoading: boolean;
  isDetailsLoading: boolean;
  lists: ResultsInterface[];
  students: StudentInterface[];
  examRoutine: GradeExamInterface;
  handlers: {
    getListsHandler();
    getDetailsHandler(query);
    editDetailsHandler(
      values,
      actions?: FormikHelpers<ResultsInterface>,
      callback?: HandlerCallbackInterface
    );
  };
}

export const DataContext = createContext<ContextInterface>({
  isLoading: false,
  isDetailsLoading: false,
  students: [],
  lists: [],
  examRoutine: undefined,
  handlers: {
    getListsHandler() {},
    getDetailsHandler(query) {},
    editDetailsHandler(values, actions, callback) {},
  },
});

const DataContextProvider = () => {
  const { postApi, getApi } = Api();
  const {
    handlers: { setSuccessState, setErrorState, setLoadingState },
  } = useContext(AppContext);
  const [isLoading, setLoading] = useState(false);
  const [isDetailsLoading, setDetailsLoading] = useState(false);
  const [lists, setLists] = useState([]);
  const [students, setStudents] = useState([]);
  const [examRoutine, setExamRoutine] = useState(undefined);

  const dataHandlers = {
    getListsHandler: async () => {
      try {
        setLoading(true);
        let res = await getApi(apiUrl.result.get_list);
        setLists(res.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoading(false);
      }
    },
    getDetailsHandler: async (query) => {
      try {
        setDetailsLoading(true);
        setStudents([]);
        setExamRoutine(undefined);
        let studentRes = await getApi(apiUrl.student.get_students, query);
        let gradeExamRes = await getApi(apiUrl.gradeExam.get_gradeExam, query);
        setStudents(studentRes?.data || []);
        setExamRoutine(
          gradeExamRes?.data?.length > 0 ? gradeExamRes?.data[0] : undefined
        );
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setDetailsLoading(false);
      }
    },
    editDetailsHandler: async (
      values,
      actions: FormikHelpers<ResultsInterface>,
      callback: HandlerCallbackInterface
    ) => {
      try {
        setLoadingState(true);
        let res, message;
        res = await postApi(apiUrl.result.post_add, values);
        message = "Result added successfully";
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
    isLoading,
    isDetailsLoading,
    lists,
    students,
    examRoutine,
    handlers: dataHandlers,
  };

  return (
    <DataContext.Provider value={contextValues}>
      <Outlet />
    </DataContext.Provider>
  );
};

export default DataContextProvider;
