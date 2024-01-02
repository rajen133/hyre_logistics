import React, { createContext, useContext, useState } from 'react';

import { FormikHelpers } from 'formik';
import { Outlet } from 'react-router-dom';
import { Api } from 'services';

import ApiUrl from 'utils/apiUrl';
import { AppContext } from 'context';
import { NoticeInterface, HandlerCallbackInterface } from 'interfaces';
import useConfirm from '../../../hooks/useConfirmHook';

interface ContextInterface {
  isLoading: boolean;
  isDetailsLoading: boolean;
  noticeDetails: NoticeInterface;
  notice: NoticeInterface[];
  handlers: {
    getNoticeHandler(query);
    getNoticeDetailsHandler(itemID: string);
    editNoticeHandler(
      values,
      actions?: FormikHelpers<NoticeInterface>,
      callback?: HandlerCallbackInterface,
    );
    deleteNoticeHandler(itemID: string, callback?: HandlerCallbackInterface);
  };
}

export const NoticeContext = createContext<ContextInterface>({
  isDetailsLoading: false,
  notice: [],
  noticeDetails: undefined,
  isLoading: false,
  handlers: {
    getNoticeHandler(query) {},
    getNoticeDetailsHandler(itemID) {},
    editNoticeHandler(values, actions, callback) {},
    deleteNoticeHandler(itemID, callback) {},
  },
});

const DataContextProvider = () => {
  const { getApi, postApi, putApi, deleteApi } = Api();
  const {
    handlers: { setSuccessState, setErrorState, setLoadingState },
  } = useContext(AppContext);
  const [isLoading, setLoading] = useState(false);
  const [isDetailsLoading, setDetailsLoading] = useState(false);

  const [notice, setNotice] = useState([]);
  const [noticeDetails, setNoticeDetails] = useState();
  const { confirm } = useConfirm();

  const dataHandlers = {
    async getNoticeHandler(query) {
      try {
        setLoading(true);
        let res = await getApi(ApiUrl.notices.get_lists, query);
        let data = res?.data;
        setNotice(data);
      } catch (err) {
        setErrorState(
          true,
          typeof err?.message === 'string'
            ? err?.message
            : 'Cannot get details',
        );
      } finally {
        setLoading(false);
      }
    },
    async getNoticeDetailsHandler(itemID: string) {
      try {
        setDetailsLoading(true);
        let res = await getApi(ApiUrl.notices.get_details(itemID));
        let data = res?.data;
        setNoticeDetails(data);
      } catch (err) {
        setErrorState(
          true,
          typeof err?.message === 'string'
            ? err?.message
            : 'Cannot get details',
        );
      } finally {
        setDetailsLoading(false);
      }
    },
    editNoticeHandler: async (
      values,
      actions: FormikHelpers<NoticeInterface>,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        setLoadingState(true);
        const isEdit = values?.id;
        let res, message;
        if (isEdit) {
          res = await putApi(ApiUrl.notices.put_edit(isEdit), values);
          message = 'Notice updated successfully';
        } else {
          if (values.thumbnail === '') delete values.thumbnail;
          res = await postApi(ApiUrl.notices.post_add, values);
          message = 'Notice added successfully';
        }
        if (typeof callback?.onSuccess === 'function') {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, message);
      } catch (err) {
        if (typeof err?.message === 'object') {
          Object.keys(err?.message).map(e => {
            actions?.setFieldError(e, err?.message[e]?.join(','));
          });
        }
        setErrorState(
          true,
          typeof err?.message === 'string' ? err?.message : 'Validation error',
        );
      } finally {
        setLoadingState(false);
      }
    },
    deleteNoticeHandler: async (
      itemsID: string,
      callback: HandlerCallbackInterface,
    ) => {
      try {
        const isConfirm = await confirm(
          'Are you sure you want to delete this item?',
        );
        if (!isConfirm) {
          return;
        }
        setLoadingState(true);
        let res = await deleteApi(ApiUrl.notices.delete(itemsID));

        if (typeof callback?.onSuccess === 'function') {
          await callback.onSuccess(res?.data);
        }
        setSuccessState(true, 'Notice deleted successfully');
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
    notice,
    isDetailsLoading,
    noticeDetails,
    handlers: dataHandlers,
  };

  return (
    <NoticeContext.Provider value={contextValues}>
      <Outlet />
    </NoticeContext.Provider>
  );
};

export default DataContextProvider;
