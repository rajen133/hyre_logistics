import React, { createContext, useContext, useState } from 'react';

import { FormikHelpers } from 'formik';
import { Outlet } from 'react-router-dom';
import { Api } from 'services';

import ApiUrl from 'utils/apiUrl';
import { AppContext } from 'context';
import { HandlerCallbackInterface, ExamTypesInterface } from 'interfaces';
import { useConfirmHook } from 'hooks';

interface ContextInterface {
  isLoading: boolean;
  isDetailsLoading: boolean;
  lists: ExamTypesInterface[];
  details: ExamTypesInterface;
  handlers: {
    getListsHandler();
    getDetailsHandler(itemId);
    editDetailsHandler(
      values,
      actions?: FormikHelpers<ExamTypesInterface>,
      callback?: HandlerCallbackInterface,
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
    getListsHandler() {},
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
    getListsHandler: async () => {
      try {
        setLoading(true);
        let res = await getApi(ApiUrl.examType.get_examTypes);
        setLists(res.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoading(false);
      }
    },
    getDetailsHandler: async itemId => {
      try {
        setDetailsLoading(true);
        setDetails(undefined);
        let res = await getApi(ApiUrl.examType.get_examTypesDetails(itemId));
        setDetails(res.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setDetailsLoading(false);
      }
    },
    editDetailsHandler: async (
      values,
      actions: FormikHelpers<ExamTypesInterface>,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        setLoadingState(true);
        const isEdit = values?.id;
        let res, message;
        if (isEdit) {
          res = await putApi(
            ApiUrl.examType.put_editExamTypesDetails(isEdit),
            values,
          );
          message = 'Exam type updated successfully';
        } else {
          res = await postApi(ApiUrl.examType.post_addExamTypes, values);
          message = 'Exam type added successfully';
        }
        if (typeof callback?.onSuccess === 'function') {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, message);
      } catch (err) {
        let message = '';
        if (err?.message?.name && err?.message?.name?.length > 0) {
          message = err?.message?.name[0];
        } else {
          message = err?.message;
        }

        if (typeof err?.message === 'object') {
          Object.keys(err?.message).map(e => {
            actions?.setFieldError(e, err?.message[e]?.join(','));
          });
        }
        setErrorState(true, message);
      } finally {
        setLoadingState(false);
      }
    },
    deleteHandler: async (itemsID, callback: HandlerCallbackInterface) => {
      try {
        const isConfirm = await confirm(
          'Are you sure you want to delete this Exam Type ?',
        );
        if (!isConfirm) {
          return;
        }
        setLoadingState(true);
        let res = await deleteApi(ApiUrl.examType.delete_examTypes(itemsID));
        if (typeof callback?.onSuccess === 'function') {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, 'Exam type deleted successfully');
      } catch (err) {
        setErrorState(true, err?.message);
        if (typeof callback.onError === 'function') {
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
