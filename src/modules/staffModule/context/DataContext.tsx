import React, { createContext, useContext, useState } from "react";

import { FormikHelpers } from "formik";
import { Outlet } from "react-router-dom";
import { Api } from "services";

import ApiUrl from "utils/apiUrl";
import { AppContext } from "context";
import {
  HandlerCallbackInterface,
  StaffInterface,
  TeachingDetailsInterface,
} from "interfaces";
import { useConfirmHook } from "hooks";

interface ContextInterface {
  isLoading: boolean;
  isDetailsLoading: boolean;
  staffs: StaffInterface[];
  staffDetails: StaffInterface;
  teachingDetails: TeachingDetailsInterface[];
  handlers: {
    getStaffsHandler(query?: any);
    getStaffDetailsHandler(itemID: string);
    bulkAssignUserLevelHandler(values, callback?: HandlerCallbackInterface);
    importStaffDetailsHandler(values: any);
    assignUserLevelHandler(values, callback?: HandlerCallbackInterface);
    getTeachingDetailsHandler(staff_id: string, year_id: string);
    editTeachingDetailsHandler(
      values,
      actions?: FormikHelpers<TeachingDetailsInterface>,
      callback?: HandlerCallbackInterface,
    );
    editStaffHandler(
      values,
      actions?: FormikHelpers<StaffInterface>,
      callback?: HandlerCallbackInterface,
    );
    deleteStaffHandler(itemID: string, callback?: HandlerCallbackInterface);
  };
}

export const StaffContext = createContext<ContextInterface>({
  isLoading: false,
  staffs: [],
  staffDetails: undefined,
  isDetailsLoading: false,
  teachingDetails: [],
  handlers: {
    getStaffsHandler(query?: any) {},
    assignUserLevelHandler(values, callback?: HandlerCallbackInterface) {},
    bulkAssignUserLevelHandler(values, callback?: HandlerCallbackInterface) {},
    getTeachingDetailsHandler(staff_id, year_id) {},
    editTeachingDetailsHandler(values, actions, callback) {},
    editStaffHandler(values, actions, callback) {},
    deleteStaffHandler(itemID, callback) {},
    getStaffDetailsHandler(itemID: string) {},
    importStaffDetailsHandler(values: any) {},
  },
});

const DataContextProvider = () => {
  const { postApi, getApi, deleteApi, putApi } = Api();
  const [staffs, setStaffs] = useState([]);
  const [isLoading, setLoading] = useState(false);
  const [isDetailsLoading, setDetailsLoading] = useState(false);
  const [staffDetails, setStaffDetails] = useState(null);
  const [teachingDetails, setTeachingDetails] = useState([]);

  const { confirm } = useConfirmHook();
  const {
    handlers: { setSuccessState, setErrorState, setLoadingState },
  } = useContext(AppContext);

  const dataHandlers = {
    async getStaffsHandler(query?: any) {
      try {
        setLoading(true);
        const res = await getApi(ApiUrl.staff.get_staffs, {
          ...query,
        });
        setStaffs(res?.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoading(false);
      }
    },
    async getTeachingDetailsHandler(staff_id, year_id) {
      try {
        setLoading(true);
        const res = await getApi(
          ApiUrl.staff.get_teachingDetails(staff_id, year_id),
        );
        setTeachingDetails(res?.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoading(false);
      }
    },
    async importStaffDetailsHandler(values) {
      try {
        setLoadingState(true);
        const res = await postApi(ApiUrl.staff.post_importStaff, {
          ...values,
        });
        setSuccessState(true, res?.data.message);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoadingState(false);
      }
    },
    async getStaffDetailsHandler(itemID: string) {
      try {
        setDetailsLoading(true);
        const res = await getApi(ApiUrl.staff.get_staffDetails(itemID));
        let data: StaffInterface = res?.data;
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
        setStaffDetails(data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setDetailsLoading(false);
      }
    },
    editStaffHandler: async (
      values,
      actions: FormikHelpers<StaffInterface>,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        setLoadingState(true);
        const isEdit = values?.id;
        let res, message;
        if (isEdit) {
          res = await putApi(ApiUrl.staff.put_editStaff(isEdit), values);
          message = "Staff updated successfully";
        } else {
          res = await postApi(ApiUrl.staff.post_addStaff, values);
          message = "Staff added successfully";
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
          typeof err?.message === "string" ? err?.message : "Validation error",
        );
        if (typeof callback.onError === "function") {
          await callback.onError(err);
        }
      } finally {
        setLoadingState(false);
      }
    },
    editTeachingDetailsHandler: async (
      values,
      actions: FormikHelpers<TeachingDetailsInterface>,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        setLoadingState(true);

        let res = await postApi(ApiUrl.staff.post_teachingDetails, values);
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, res?.data?.message);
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
        if (typeof callback.onError === "function") {
          await callback.onError(err);
        }
      } finally {
        setLoadingState(false);
      }
    },
    deleteStaffHandler: async (
      itemsID: string,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        const isConfirm = await confirm(
          "Are you sure you want to delete this Staff?",
        );
        if (!isConfirm) {
          return;
        }
        setLoadingState(true);
        let res = await deleteApi(ApiUrl.staff.delete_staff(itemsID));

        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, "Staff deleted successfully");
      } catch (err) {
        setErrorState(true, err?.message);
        if (typeof callback.onError === "function") {
          await callback.onError(err);
        }
      } finally {
        setLoadingState(false);
      }
    },
    assignUserLevelHandler: async (
      values,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        const isConfirm = await confirm(
          "Are you sure you want to change the access level?",
        );
        if (!isConfirm) {
          return;
        }
        setLoadingState(true);
        let res = await postApi(ApiUrl.userLevel.post_assign, values);

        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, "Level accessed successfully");
      } catch (err) {
        setErrorState(true, err?.message);
        if (typeof callback.onError === "function") {
          await callback.onError(err);
        }
      } finally {
        setLoadingState(false);
      }
    },
    bulkAssignUserLevelHandler: async (
      values,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        setLoadingState(true);
        let res: any = await postApi(
          ApiUrl.userLevel?.post_assignUserLevelBulk,
          values,
        );
        if (typeof callback?.onSuccess === "function") {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(
          true,
          res?.message || "User Level assigned successfully",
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
    staffs,
    isLoading,
    isDetailsLoading,
    staffDetails,
    teachingDetails,
    handlers: dataHandlers,
  };

  return (
    <StaffContext.Provider value={contextValues}>
      <Outlet />
    </StaffContext.Provider>
  );
};

export default DataContextProvider;
