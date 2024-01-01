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
import useConfirm from "../../../hooks/useConfirmHook";

interface ContextInterface {
  isLoading: boolean;
  isDetailsLoading: boolean;
  sections: SectionInterface[];
  sectionDetails: SectionInterface;
  handlers: {
    getSectionsHandler();
    getSectionDetailsHandler(itemId);
    editSectionHandler(
      values,
      actions?: FormikHelpers<SectionInterface>,
      callback?: HandlerCallbackInterface
    );
    setSectionPriorityHandler(values, callback?: HandlerCallbackInterface);
    deleteSectionHandler(itemID: string, callback?: HandlerCallbackInterface);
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
    setSectionPriorityHandler(values, callback) {},
    editSectionHandler(values, actions, callback) {},
    deleteSectionHandler(itemID: string, callback) {},
  },
});

const DataContextProvider = () => {
  const { postApi, getApi, putApi, deleteApi } = Api();
  const { confirm } = useConfirm();
  const {
    handlers: { setSuccessState, setErrorState, setLoadingState },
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
        setSectionDetails(undefined);
        let res = await getApi(ApiUrl.section.get_sectionDetails(itemId));
        setSectionDetails(res.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setDetailsLoading(false);
      }
    },
    setSectionPriorityHandler: async (
      values,
      callback: HandlerCallbackInterface
    ) => {
      try {
        let res = await postApi(ApiUrl.section.post_setSectionPriority, values);
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
      } catch (err) {
        if (typeof callback.onError === "function") {
          await callback.onError(err);
        }
      } finally {
      }
    },
    editSectionHandler: async (
      values,
      actions: FormikHelpers<GradeInterface>,
      callback: HandlerCallbackInterface
    ) => {
      try {
        typeof actions?.setSubmitting === "function" &&
          actions?.setSubmitting(true);
        const isEdit = values?.id;
        let res, message;
        if (isEdit) {
          res = await putApi(ApiUrl.section.put_editSection(isEdit), values);
          message = "Section updated successfully";
        } else {
          res = await postApi(ApiUrl.section.post_addSection, values);
          message = "Section added successfully";
        }
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, message);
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
    deleteSectionHandler: async (
      itemsID: string,
      callback: HandlerCallbackInterface
    ) => {
      try {
        const isConfirm = await confirm(
          "Are you sure you want to delete this Section?"
        );
        if (!isConfirm) {
          return;
        }
        setLoadingState(true);
        let res = await deleteApi(ApiUrl.section.delete_section(itemsID));

        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, "Section deleted successfully");
      } catch (err) {
        setErrorState(true, err?.message);
        if (typeof callback.onError === "function") {
          await callback.onError(err);
        }
      } finally {
        setLoadingState(false);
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
