import React, { createContext, useContext, useState } from "react";

import { FormikHelpers } from "formik";
import { Outlet } from "react-router-dom";
import { Api } from "services";

import ApiUrl from "utils/apiUrl";
import { AppContext } from "context";
import { HandlerCallbackInterface, GradeExamInterface } from "interfaces";
import { useConfirmHook } from "hooks";

interface ContextInterface {
  isLoading: boolean;
  isDetailsLoading: boolean;
  lists: GradeExamInterface[];
  details: GradeExamInterface;
  handlers: {
    getListsHandler(query: any);
    getDetailsHandler(itemId);
    editDetailsHandler(
      values,
      actions?: FormikHelpers<GradeExamInterface>,
      callback?: HandlerCallbackInterface
    );
    deleteHandler(itemID: string, callback?: HandlerCallbackInterface);
  };
}

export const DataContext = createContext<ContextInterface>({
  isDetailsLoading: false,
  isLoading: false,
  lists: [],
  details: undefined,
  handlers: {
    getListsHandler(query) {},
    getDetailsHandler(itemId) {},
    editDetailsHandler(values, actions, callback) {},
    deleteHandler(itemID, callback) {},
  },
});

const DataContextProvider = () => {
  const { postApi, getApi, putApi, deleteApi } = Api();
  const { confirm } = useConfirmHook();
  const {
    handlers: { setSuccessState, setErrorState, setLoadingState },
  } = useContext(AppContext);
  const [isLoading, setLoading] = useState(false);
  const [isDetailsLoading, setDetailsLoading] = useState(false);
  const [lists, setLists] = useState([]);
  const [details, setDetails] = useState(null);

  const dataHandlers = {
    getListsHandler: async (query) => {
      try {
        setLoading(true);
        let res = await getApi(ApiUrl.gradeExam.get_gradeExam, query);
        setLists(res.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoading(false);
      }
    },
    getDetailsHandler: async (itemId) => {
      try {
        setDetailsLoading(true);
        setDetails(undefined);
        let res = await getApi(ApiUrl.gradeExam.get_gradeExamDetails(itemId));
        let data = res?.data;
        data.details =
          typeof data?.details === "string"
            ? JSON.parse(data?.details)
            : data?.details;
        setDetails(data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setDetailsLoading(false);
      }
    },
    editDetailsHandler: async (
      values,
      actions: FormikHelpers<GradeExamInterface>,
      callback: HandlerCallbackInterface
    ) => {
      try {
        setLoadingState(true);
        const isEdit = values?.id;
        let res, message;
        const payload = { ...values };
        if (payload?.isUpdateSubject) {
          delete payload.isUpdateSubject;
        }
        if (payload?.isSameTime) {
          delete payload.isSameTime;
        }
        payload.details = payload?.details?.map((e) => {
          return {
            ...e,
            end_time:
              e?.end_time?.split(":")?.length > 2
                ? e.end_time
                : e?.end_time + ":00",
            start_time:
              e?.start_time?.split(":")?.length > 2
                ? e.start_time
                : e?.start_time + ":00",
          };
        });
        if (isEdit) {
          res = await putApi(
            ApiUrl.gradeExam.put_editGradeExamDetails(isEdit),
            payload
          );
          message = "Grade exam updated successfully";
        } else {
          res = await postApi(ApiUrl.gradeExam.post_addGradeExam, payload);
          message = "Grade exam type added successfully";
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
          typeof err?.message === "string" ? err?.message : "Validation error"
        );
      } finally {
        setLoadingState(false);
      }
    },
    deleteHandler: async (itemsID, callback: HandlerCallbackInterface) => {
      try {
        const isConfirm = await confirm(
          "Are you sure you want to delete this grade exam ?"
        );
        if (!isConfirm) {
          return;
        }
        setLoadingState(true);
        let res = await deleteApi(ApiUrl.gradeExam.delete_gradeExam(itemsID));
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, "Grade exam deleted successfully");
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
    isDetailsLoading,
    details,
    lists,
    handlers: dataHandlers,
  };

  return (
    <DataContext.Provider value={contextValues}>
      <Outlet />
    </DataContext.Provider>
  );
};

export default DataContextProvider;
