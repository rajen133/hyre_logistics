import React, { createContext, useContext } from "react";
import { HandlerCallbackInterface, GradeInterface } from "interfaces";
import { FormikHelpers } from "formik";
import { Outlet } from "react-router-dom";
import { Api } from "services";
import ApiUrl from "utils/apiUrl";
import { AppContext } from "context";

interface ContextInterface {
  handlers: {
    createGradeHandler(
      values,
      actions?: FormikHelpers<GradeInterface>,
      callback?: HandlerCallbackInterface
    );
  };
}

export const GradeContext = createContext<ContextInterface>({
  handlers: {
    createGradeHandler(values, actions, callback) {},
  },
});

const DataContextProvider = () => {
  const { postApi } = Api();
  const {
    handlers: { setSuccessState, setErrorState },
  } = useContext(AppContext);

  const dataHandlers = {
    createGradeHandler: async (
      values,
      actions,
      callback: HandlerCallbackInterface
    ) => {
      try {
        typeof actions?.setSubmitting === "function" &&
          actions?.setSubmitting(true);
        let res = await postApi(ApiUrl.grade.post_addGrade, values);
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, "Grade added successfully");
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
    handlers: dataHandlers,
  };

  return (
    <GradeContext.Provider value={contextValues}>
      <Outlet />
    </GradeContext.Provider>
  );
};

export default DataContextProvider;
