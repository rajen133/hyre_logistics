import React, { createContext, useContext, useState } from "react";
import {
  HandlerCallbackInterface,
  GradeInterface,
  SectionInterface,
} from "interfaces";
import { FormikHelpers } from "formik";
import { Outlet } from "react-router-dom";
import { Api } from "services";
import ApiUrl from "utils/apiUrl";
import { AppContext } from "context";

interface ContextInterface {
  isLoading: boolean;
  isDetailsLoading: boolean;
  sections: SectionInterface[];
  sectionDetails: SectionInterface;
  handlers: {
    getSectionsHandler();
    getSectionDetailsHandler(itemId);
    createSectionHandler(
      values,
      actions?: FormikHelpers<SectionInterface>,
      callback?: HandlerCallbackInterface
    );
    assignGradeHandler(
      values,
      actions?: FormikHelpers<SectionInterface>,
      callback?: HandlerCallbackInterface
    );
  };
}

export const SectionContext = createContext<ContextInterface>({
  isLoading: false,
  isDetailsLoading: false,
  sectionDetails: undefined,
  sections: [],
  handlers: {
    getSectionsHandler() {},
    getSectionDetailsHandler(itemId) {},
    assignGradeHandler(
      values,
      actions?: FormikHelpers<SectionInterface>,
      callback?: HandlerCallbackInterface
    ) {},
    createSectionHandler(values, actions, callback) {},
  },
});

const DataContextProvider = () => {
  const { postApi, getApi, putApi } = Api();
  const {
    handlers: { setSuccessState, setErrorState },
  } = useContext(AppContext);
  const [isLoading, setLoading] = useState(false);
  const [isDetailsLoading, setDetailsLoading] = useState(false);
  const [sections, setSections] = useState([]);
  const [sectionDetails, setSectionDetails] = useState();
  const dataHandlers = {
    async getSectionsHandler() {
      try {
        setLoading(true);
        let res = await getApi(ApiUrl.section.get_sections);
        setSections(res.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoading(false);
      }
    },
    async getSectionDetailsHandler(itemId) {
      try {
        setDetailsLoading(true);
        let res = await getApi(ApiUrl.section.get_sectionDetails + itemId);
        setSectionDetails(res.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setDetailsLoading(false);
      }
    },
    createSectionHandler: async (
      values,
      actions: FormikHelpers<GradeInterface>,
      callback: HandlerCallbackInterface
    ) => {
      try {
        typeof actions?.setSubmitting === "function" &&
          actions?.setSubmitting(true);
        let res = await postApi(ApiUrl.section.post_addSection, values);
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, "Section added successfully");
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
    assignGradeHandler: async (
      values,
      actions: FormikHelpers<GradeInterface>,
      callback: HandlerCallbackInterface
    ) => {
      try {
        typeof actions?.setSubmitting === "function" &&
          actions?.setSubmitting(true);
        let res = await postApi(ApiUrl.section.post_assignGrades, values);
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, "Grade assign successfully");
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
    sections,
    sectionDetails,
    handlers: dataHandlers,
  };

  return (
    <SectionContext.Provider value={contextValues}>
      <Outlet />
    </SectionContext.Provider>
  );
};

export default DataContextProvider;
