import React, { createContext, useContext, useState } from "react";

import { FormikHelpers } from "formik";
import { Api } from "services";
import { apiUrl } from "utils";
import { AppContext } from "context";
import {
  GradeExamInterface,
  HandlerCallbackInterface,
  ResultsInterface,
  StudentInterface,
} from "interfaces";
import { ResultFormikValue } from "../helpers";

interface ContextInterface {
  isLoading: boolean;
  isDetailsLoading: boolean;
  lists: {
    [id: string]: ResultsInterface;
  };
  students: StudentInterface[];
  examRoutine: GradeExamInterface;
  handlers: {
    getDetailsHandler(query);
    editDetailsHandler(
      values,
      actions?: FormikHelpers<ResultsInterface>,
      callback?: HandlerCallbackInterface
    );
    publishResultHandler(query, callback?: HandlerCallbackInterface);
    importResultHandler(values);
  };
}

export const ResultDataContext = createContext<ContextInterface>({
  isLoading: false,
  isDetailsLoading: false,
  students: [],
  lists: undefined,
  examRoutine: undefined,
  handlers: {
    getDetailsHandler(query) {},
    editDetailsHandler(values, actions, callback) {},
    publishResultHandler(query) {},
    importResultHandler(values) {},
  },
});

const DataContextProvider = ({ children }) => {
  const { postApi, getApi } = Api();
  const {
    handlers: { setSuccessState, setErrorState, setLoadingState },
  } = useContext(AppContext);
  const [isLoading, setLoading] = useState(false);
  const [isDetailsLoading, setDetailsLoading] = useState(false);
  const [lists, setLists] = useState(undefined);
  const [students, setStudents] = useState([]);
  const [examRoutine, setExamRoutine] = useState(undefined);

  const dataHandlers = {
    getDetailsHandler: async (query) => {
      try {
        setDetailsLoading(true);
        setStudents([]);
        setLists(undefined);

        setExamRoutine(undefined);
        const res = await Promise.all([
          getApi(apiUrl.student.get_students, query),
          getApi(apiUrl.gradeExam.get_gradeExam, query),
          getApi(apiUrl.result.get_list, query),
        ]);
        let studentRes = res?.[0];
        let gradeExamRes = res?.[1];
        const preResultsRes: any[] = res?.[2]?.data;
        if (preResultsRes?.length > 0) {
          let tempMarks = {};
          preResultsRes?.forEach((e) => {
            let subjectMarks = {
              subject_id: e?.subject_id,
              obtained_marks:
                typeof e?.obtained_marks == "string"
                  ? JSON.parse(e?.obtained_marks)
                  : e?.obtained_marks,
            };
            if (tempMarks[e?.student_id]) {
              tempMarks[e?.student_id]?.push(subjectMarks);
            } else {
              tempMarks[e?.student_id] = [subjectMarks];
            }
          });
          let newMarks = {};

          Object.keys(tempMarks)?.map((key) => {
            newMarks[key] = ResultFormikValue.marksValues({
              student_id: key,
              subjects: tempMarks[key],
            });
          });
          setLists(newMarks);
        }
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
    publishResultHandler: async (
      values,
      callback: HandlerCallbackInterface
    ) => {
      try {
        setLoadingState(true);
        let res, message;
        res = await postApi(apiUrl.result.post_publish, values);
        message = "Result published successfully";
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, message);
      } catch (err) {
        setErrorState(
          true,
          typeof err?.message === "string" ? err?.message : "Validation error"
        );
      } finally {
        setLoadingState(false);
      }
    },
    async importResultHandler(values) {
      try {
        setLoadingState(true);
        const res = await postApi(apiUrl.result.post_import, {
          ...values,
        });
        setSuccessState(true, res?.data.message);
      } catch (err) {
        setErrorState(true, err?.message);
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
    <ResultDataContext.Provider value={contextValues}>
      {children}
    </ResultDataContext.Provider>
  );
};

export default DataContextProvider;
