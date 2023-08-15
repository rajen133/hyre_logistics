import React, { createContext, useContext, useState } from "react";

import { FormikHelpers } from "formik";
import { Outlet } from "react-router-dom";

import { Api } from "services";
import ApiUrl from "utils/apiUrl";
import { AppContext } from "context";
import { HandlerCallbackInterface, GradeInterface } from "interfaces";
import { SubjectDetailsPayloadInterface } from "../interfaces";

interface ContextInterface {
  isLoading: boolean;
  isDetailsLoading: boolean;
  grades: GradeInterface[];
  gradeDetails: GradeInterface;
  handlers: {
    getGradeHandler();
    getGradeDetailsHandler(itemId: string);
    getGradeSubjectsByYear(
      gradeID: string,
      yearID: string
    ): Promise<SubjectDetailsPayloadInterface[]>;
    editGradeHandler(
      values,
      actions?: FormikHelpers<GradeInterface>,
      callback?: HandlerCallbackInterface
    );
    assignSectionsHandler(
      values,
      actions?: FormikHelpers<GradeInterface>,
      callback?: HandlerCallbackInterface
    );
    assignSubjectHandler(
      values,
      actions?: FormikHelpers<GradeInterface>,
      callback?: HandlerCallbackInterface
    );
  };
}

export const GradeContext = createContext<ContextInterface>({
  isLoading: false,
  gradeDetails: undefined,
  isDetailsLoading: false,
  grades: [],
  handlers: {
    getGradeHandler() {},
    getGradeDetailsHandler(itemId: string) {},
    editGradeHandler(values, actions, callback) {},
    assignSubjectHandler(values, actions, callback) {},
    assignSectionsHandler(values, actions, callback) {},
    async getGradeSubjectsByYear(
      gradeID: string,
      yearID: string
    ): Promise<SubjectDetailsPayloadInterface[]> {
      return [];
    },
  },
});

const DataContextProvider = () => {
  const { postApi, getApi, putApi } = Api();
  const {
    handlers: { setSuccessState, setErrorState },
  } = useContext(AppContext);
  const [isLoading, setLoading] = useState(false);
  const [isDetailsLoading, setDetailsLoading] = useState(false);
  const [grades, setGrades] = useState([]);
  const [gradeDetails, setGradeDetails] = useState();
  const dataHandlers = {
    async getGradeHandler() {
      try {
        setLoading(true);
        let res = await getApi(ApiUrl.grade.get_grades);
        setGrades(res.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoading(false);
      }
    },
    async getGradeDetailsHandler(itemId) {
      try {
        setDetailsLoading(true);
        setGradeDetails(undefined);
        let res = await getApi(ApiUrl.grade.get_gradeDetails(itemId));
        setGradeDetails(res?.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setDetailsLoading(false);
      }
    },
    getGradeSubjectsByYear: async (
      gradeID: string,
      yearID: string
    ): Promise<SubjectDetailsPayloadInterface[]> => {
      try {
        setDetailsLoading(true);
        let res = await getApi(
          ApiUrl.grade.get_subjectsByGradeAndYear(gradeID, yearID)
        );
        return res?.data;
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setDetailsLoading(false);
      }
      return [];
    },
    editGradeHandler: async (
      values,
      actions,
      callback: HandlerCallbackInterface
    ) => {
      try {
        typeof actions?.setSubmitting === "function" &&
          actions?.setSubmitting(true);
        const isEdit = values?.id;
        let res, successMessage;
        if (isEdit) {
          res = await putApi(ApiUrl.grade.put_editGrade(isEdit), values);
          successMessage = "Grade updated successfully";
        } else {
          res = await postApi(ApiUrl.grade.post_addGrade, values);
          successMessage = "Grade added successfully";
        }

        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, successMessage);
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
    assignSubjectHandler: async (
      values,
      actions,
      callback: HandlerCallbackInterface
    ) => {
      try {
        typeof actions?.setSubmitting === "function" &&
          actions?.setSubmitting(true);
        let res = await postApi(ApiUrl.grade.post_assign_subjects, values);
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, "Subject assigned successfully");
      } catch (err) {
        setErrorState(true, err?.message);
        if (typeof callback.onError === "function") {
          await callback.onError(err);
        }
      } finally {
        typeof actions?.setSubmitting === "function" &&
          actions?.setSubmitting(false);
      }
    },
    assignSectionsHandler: async (
      values,
      actions,
      callback: HandlerCallbackInterface
    ) => {
      try {
        typeof actions?.setSubmitting === "function" &&
          actions?.setSubmitting(true);
        let res = await postApi(ApiUrl.grade.post_assignSections, values);
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, "Sections assigned successfully");
      } catch (err) {
        setErrorState(true, err?.message);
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
    isDetailsLoading,
    grades,
    gradeDetails,
    handlers: dataHandlers,
  };

  return (
    <GradeContext.Provider value={contextValues}>
      <Outlet />
    </GradeContext.Provider>
  );
};

export default DataContextProvider;
