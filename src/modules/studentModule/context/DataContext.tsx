import React, { createContext, useContext, useState } from "react";

import { FormikHelpers } from "formik";
import { Outlet } from "react-router-dom";
import { Api } from "services";

import { apiUrl } from "utils";
import { AppContext } from "context";
import {
  HandlerCallbackInterface,
  StudentAttributeInterface,
  StudentInterface,
} from "interfaces";
import { useConfirmHook } from "hooks";
import { AssignOptionalSubjectInterface } from "../interfaces";

interface ContextInterface {
  isLoading: boolean;
  isDetailsLoading: boolean;
  students: StudentInterface[];
  studentDetails: StudentInterface;
  studentAttribute: StudentAttributeInterface;
  handlers: {
    getStudentsHandler(query?: any): Promise<StudentInterface[]>;
    getStudentDetailsHandler(itemID: string): any;
    createUserHandler(values: any, callback?: HandlerCallbackInterface): any;
    importStudentDetailsHandler(values: any): any;
    getStudentAttributeHandler(): any;
    editStudentHandler(
      values: any,
      actions?: FormikHelpers<StudentInterface>,
      callback?: HandlerCallbackInterface,
    ): any;
    getAssignedOptionalSubjectHandler(
      query: any,
    ): Promise<AssignOptionalSubjectInterface[]>;
    assignRollNumberHandler(
      values: any,
      callback?: HandlerCallbackInterface,
    ): any;
    assignOptionalSubjectHandler(
      values: any,
      callback?: HandlerCallbackInterface,
    ): any;
    deleteStudentHandler(
      item: string,
      callback?: HandlerCallbackInterface,
    ): any;
  };
}

export const StudentContext = createContext<ContextInterface>({
  students: [],
  studentDetails: null,
  isDetailsLoading: false,
  isLoading: false,
  studentAttribute: undefined,
  handlers: {
    async getStudentsHandler(query?: any) {
      return [];
    },
    async getAssignedOptionalSubjectHandler(query?: any) {
      return [];
    },
    getStudentAttributeHandler(): any {},
    createUserHandler(value, callback) {},
    getStudentDetailsHandler(itemID: string) {},
    editStudentHandler(values, actions, callback) {},
    assignRollNumberHandler(values, callback) {},
    assignOptionalSubjectHandler(values, callback) {},
    deleteStudentHandler(item, callback) {},
    importStudentDetailsHandler(values) {},
  },
});

const DataContextProvider = () => {
  const { postApi, getApi, putApi, deleteApi } = Api();
  const [students, setStudents] = useState([]);
  const [studentDetails, setStudentDetails] = useState(null);
  const [studentAttribute, setStudentAttribute] = useState(undefined);
  const [isLoading, setLoading] = useState(false);
  const [isDetailsLoading, setDetailsLoading] = useState(false);
  const { confirm } = useConfirmHook();
  const {
    state: { profileDetails },
    handlers: {
      setSuccessState,
      setErrorState,
      setLoadingState,
      setPageErrorHandler,
    },
  } = useContext(AppContext);

  const dataHandlers = {
    async getStudentsHandler(query?: any) {
      try {
        setLoading(true);
        const res = await getApi(apiUrl.student.get_students, {
          ...query,
        });
        setStudents(res?.data);
        return res?.data;
      } catch (err) {
        setErrorState(true, err?.message);
        return [];
      } finally {
        setLoading(false);
      }
    },
    async getStudentAttributeHandler(query?: any) {
      try {
        setLoadingState(true);
        const res = await getApi(apiUrl.customAttribute?.get_lists, {
          ...query,
        });
        setStudentAttribute(res?.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoadingState(false);
      }
    },

    async getAssignedOptionalSubjectHandler(query?: any) {
      try {
        setLoading(true);
        const res = await getApi(apiUrl.student.get_assignOptionalSubject, {
          ...query,
        });
        return res?.data;
      } catch (err) {
        return [];
      } finally {
        setLoading(false);
      }
    },
    async importStudentDetailsHandler(values: any) {
      try {
        setLoadingState(true);
        const res = await postApi(apiUrl.student.post_importStudent, {
          ...values,
        });
        setSuccessState(true, res?.data.message);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoadingState(false);
      }
    },
    async getStudentDetailsHandler(itemID: string) {
      try {
        setDetailsLoading(true);
        const res = await getApi(
          apiUrl.student.get_studentDetails(
            itemID || profileDetails?.entity_id,
          ),
        );
        let data: StudentInterface = res?.data;
        data.families = data?.families?.map((e) => {
          return {
            ...e,
            occupation:
              typeof e?.occupation === "string"
                ? JSON.parse(e?.occupation)
                : e?.occupation,
          };
        });
        data.documents = data?.documents?.map((e) => {
          return {
            ...e,
            document:
              typeof e?.document === "string"
                ? JSON.parse(e?.document)
                : e?.document,
          };
        });
        data.disease =
          typeof data?.disease === "string"
            ? JSON.parse(data?.disease)
            : data?.disease;
        data.medications =
          typeof data?.medications === "string"
            ? JSON.parse(data?.medications)
            : data?.medications;
        setStudentDetails(data);
      } catch (err) {
        setPageErrorHandler(true, err?.message);
        setErrorState(true, err?.message);
      } finally {
        setDetailsLoading(false);
      }
    },
    editStudentHandler: async (
      values: any,
      actions: FormikHelpers<StudentInterface>,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        setLoadingState(true);
        const isEdit = values?.id;
        let res: any, message: string;
        if (isEdit) {
          res = await putApi(
            apiUrl.student.put_editStudent(values?.id),
            values,
          );
          message = "Student updated successfully";
        } else {
          res = await postApi(apiUrl.student.post_addStudent, values);
          message = "Student added successfully";
        }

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
          typeof err?.message === "string"
            ? err?.message
            : err?.message?.email
              ? "Student email is already taken."
              : "Validation error",
        );
        if (typeof callback.onError === "function") {
          await callback.onError(err);
        }
      } finally {
        setLoadingState(false);
      }
    },
    assignRollNumberHandler: async (
      values,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        values["data"].map((item) => {
          delete item["shouldHaveLevelID"];
          delete item["shouldHaveSectionID"];
        });

        setLoadingState(true);
        const res: any = await postApi(
          apiUrl.student.post_assignRollNumber,
          values,
        );
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, res?.message);
      } catch (err) {
        setErrorState(
          true,
          typeof err?.message === "string" ? err?.message : "Validation error",
        );
        if (typeof callback.onError === "function") {
          await callback.onError(err);
        }
      } finally {
        setLoadingState(false);
      }
    },
    assignOptionalSubjectHandler: async (
      values,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        setLoadingState(true);
        const res: any = await postApi(
          apiUrl.student.post_assignOptionalSubject,
          values,
        );
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, res?.message);
      } catch (err) {
        setErrorState(
          true,
          typeof err?.message === "string" ? err?.message : "Validation error",
        );
        if (typeof callback.onError === "function") {
          await callback.onError(err);
        }
      } finally {
        setLoadingState(false);
      }
    },
    deleteStudentHandler: async (
      itemsID: string,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        const isConfirm = await confirm(
          "Are you sure you want to delete this Student?",
        );
        if (!isConfirm) {
          return;
        }
        setLoadingState(true);
        let res = await deleteApi(apiUrl.student.delete_student(itemsID));

        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, "Student deleted successfully");
      } catch (err) {
        setErrorState(true, err?.message);
        if (typeof callback.onError === "function") {
          await callback.onError(err);
        }
      } finally {
        setLoadingState(false);
      }
    },
    createUserHandler: async (values, callback: HandlerCallbackInterface) => {
      try {
        const isConfirm = await confirm(
          "Are you sure you want to create user for selected student(s)?",
        );
        if (!isConfirm) {
          return;
        }
        setLoadingState(true);
        let res: any = await postApi(apiUrl.student.post_createUser, values);

        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(
          true,
          res?.data?.message || "User created successfully",
        );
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
    students,
    isDetailsLoading,
    studentDetails,
    studentAttribute,
    handlers: dataHandlers,
  };

  return (
    <StudentContext.Provider value={contextValues}>
      <Outlet />
    </StudentContext.Provider>
  );
};

export default DataContextProvider;
