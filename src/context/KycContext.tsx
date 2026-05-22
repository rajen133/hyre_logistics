import { createContext, useMemo } from "react";
import { ICallbackFunction, IContext, IPaginateData } from "interfaces";
import { useContextData } from "hooks";
import { ApiUrl } from "constant";
import { IKyc } from "interfaces";

interface IKyContext extends IContext<IPaginateData<IKyc>, IKyc> {
  myKyc: IKyc;
  isMyKycLoading: boolean;
  getMyKycHandler: (query?: any) => Promise<void>;
  updateKYCStatus: (payload: any, cb?: ICallbackFunction) => Promise<void>;
}
export const KycContext = createContext<IKyContext>({
  isLoading: false,
  lists: undefined,
  details: undefined,
  myKyc: undefined,
  isMyKycLoading: false,
  currentPage: 1,
  isDetailsLoading: false,
  getMyKycHandler: async (query) => {},
  editHandler: async (payload, cb) => {},
  updateKYCStatus: async (payload, cb) => {},
  getDetailsHandler: async (id) => {},
  getListHandler: async (query) => {},
  deleteHandler: async (id, cb) => {},
});

export default function ContextProvider({ children }) {
  const {
    isLoading,
    isDetailsLoading,
    getDetailsHandler,
    details,
    getListHandler,
    lists,
    editHandler,
    saveHandler,
    currentPage,
  } = useContextData();
  const {
    details: myKyc,
    getDetailsHandler: getMyKycHandler,
    isDetailsLoading: isMyKycLoading,
  } = useContextData();
  const Handlers = useMemo(
    () => ({
      getListHandler: async (query: any) => {
        return getListHandler(ApiUrl.kyc.get_lists, query);
      },
      getMyKycHandler: async (query?: any) => {
        return getMyKycHandler(ApiUrl.kyc.get_my, query);
      },
      getDetailsHandler: async (id: string) => {
        return getDetailsHandler(ApiUrl.kyc.get_details(id));
      },
      editHandler: async (payload: any, cb: ICallbackFunction) => {
        if (payload?._id) {
          return editHandler(ApiUrl.kyc.put_update, payload, cb);
        }

        return saveHandler(ApiUrl.kyc.post_save, payload, cb);
      },
      updateKYCStatus: async (payload: any, cb: ICallbackFunction) => {
        return editHandler(ApiUrl.kyc.put_updateStatus(payload?._id), payload, cb);
      },
    }),
    [editHandler, getDetailsHandler, getListHandler, getMyKycHandler, saveHandler]
  );
  const value = useMemo(
    () => ({
      myKyc,
      isMyKycLoading,
      isDetailsLoading,
      isLoading,
      lists,
      details,
      currentPage,
      ...Handlers,
    }),
    [Handlers, currentPage, details, isDetailsLoading, isLoading, isMyKycLoading, lists, myKyc]
  );
  return <KycContext.Provider value={value}>{children}</KycContext.Provider>;
}
