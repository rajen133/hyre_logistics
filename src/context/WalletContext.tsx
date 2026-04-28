import { createContext } from "react";
import {
  ICallbackFunction,
  IPaginateData,
  ITransaction,
  IWallet,
  LoadWalletServiceProvider,
  PaymentThrough,
} from "interfaces";
import { useContextData } from "hooks";
import { ApiUrl } from "constant";

interface IWalletContext {
  isMyWalletLoading: boolean;
  isTransactionLoading: boolean;
  myWallet: IWallet;
  transactions: IPaginateData<ITransaction>;

  getMyWalletHandler(): Promise<void>;
  getTransactionsHandler(query?: any): Promise<void>;
  makeActivityPaymentHandler(
    payload: {
      activityId: string;
      paymentThrough: PaymentThrough;
    },
    cb: ICallbackFunction
  ): Promise<void>;
  loadPaymentHandler(
    payload: {
      amount?: number;
      activityId?: string;
      serviceProvider?: LoadWalletServiceProvider;
    },
    cb: ICallbackFunction
  ): Promise<void>;
}
export const WalletContext = createContext<IWalletContext>({
  isMyWalletLoading: false,
  isTransactionLoading: false,
  myWallet: undefined,
  transactions: undefined,
  async loadPaymentHandler(payload, cb) {},
  async getTransactionsHandler() {},
  async getMyWalletHandler() {},
  async makeActivityPaymentHandler(payload, cb) {},
});

export default function ContextProvider({ children }) {
  const {
    isLoading: isTransactionLoading,
    lists: transactions,
    isDetailsLoading: isMyWalletLoading,
    details: myWallet,
    getDetailsHandler: getMyWalletHandler,
    getListHandler: getTransactionsHandler,
    saveHandler: loadPaymentHandler,
    editHandler: makeWalletPaymentHandler,
  } = useContextData();
  const onSuccessInitiateLoadPayment = (paymentUrl: string, params: any) => {
    try {
      const form = document.createElement("form");
      form.action = paymentUrl;
      form.method = "POST";

      Object.keys(params || {}).forEach((key) => {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = key;
        input.value = params[key];
        form.appendChild(input);
      });

      document.body.appendChild(form);
      form.submit();
    } catch (err) {
      console.log(err);
    }
  };

  const Handlers = {
    async loadPaymentHandler(
      payload: {
        amount?: number;
        activityId?: string;
        serviceProvider: LoadWalletServiceProvider;
      },
      cb: ICallbackFunction
    ) {
      let url: string;

      switch (payload?.serviceProvider) {
        case LoadWalletServiceProvider.ESEWA:
          url = ApiUrl.wallet.post_esewaInitial;
          break;

        case LoadWalletServiceProvider.KHALTI:
          url = ApiUrl.wallet.post_khaltiInitial;
          break;
        case LoadWalletServiceProvider.CONNECT_IPS:
          url = ApiUrl.wallet.post_connectipsInitial;
          break;
        default:
          throw new Error("Invalid payment provider");
      }

      return loadPaymentHandler(
        url,
        payload,
        {
          onSuccess: async (res: any) => {
            if (payload.serviceProvider === LoadWalletServiceProvider.ESEWA) {
              onSuccessInitiateLoadPayment(res?.esewaUrl, res?.params);
            }
            if (payload.serviceProvider === LoadWalletServiceProvider.KHALTI) {
              cb?.onSuccess(res); // just pass data to frontend
            }
            if (payload.serviceProvider === LoadWalletServiceProvider.CONNECT_IPS) {
              if (!res?.redirect?.url || !res?.redirect?.fields) {
                cb?.onError?.({
                  message: "ConnectIPS redirect payload missing.",
                });
                return;
              }
              onSuccessInitiateLoadPayment(res?.redirect?.url, res?.redirect?.fields);
            }
          },
          onError: async (error) => {
            cb?.onError(error);
          },
        },
        {
          hideMessage: true,
        }
      );
    },
    async makeActivityPaymentHandler(
      payload: {
        activityId: string;
        paymentThrough: PaymentThrough;
      },
      cb: ICallbackFunction
    ) {
      switch (payload?.paymentThrough) {
        case PaymentThrough.ESEWA:
          return Handlers?.loadPaymentHandler(
            {
              activityId: payload?.activityId,
              serviceProvider: LoadWalletServiceProvider.ESEWA,
            },
            {
              onError: async (error) => {
                await cb?.onError(error);
              },
              onSuccess: async (res) => {
                await Promise.all([Handlers?.getMyWalletHandler(), cb?.onSuccess(res)]);
              },
            }
          );
        case PaymentThrough.KHALTI:
          return Handlers?.loadPaymentHandler(
            {
              activityId: payload?.activityId,
              serviceProvider: LoadWalletServiceProvider.KHALTI,
            },
            {
              onError: async (error) => {
                await cb?.onError(error);
              },
              onSuccess: async (res) => {
                await Promise.all([Handlers?.getMyWalletHandler(), cb?.onSuccess(res)]);
              },
            }
          );
        case PaymentThrough.CONNECT_IPS:
          return Handlers?.loadPaymentHandler(
            {
              activityId: payload?.activityId,
              serviceProvider: LoadWalletServiceProvider.CONNECT_IPS,
            },
            {
              onError: async (error) => {
                await cb?.onError(error);
              },
              onSuccess: async (res) => {
                await Promise.all([Handlers?.getMyWalletHandler(), cb?.onSuccess(res)]);
              },
            }
          );
        case PaymentThrough.HYRE_WALLET:
          return makeWalletPaymentHandler(
            ApiUrl.wallet.put_payThroughWallet(payload?.activityId),
            {},
            {
              onError: async (error) => {
                await cb?.onError(error);
              },
              onSuccess: async (res) => {
                await Promise.all([Handlers?.getMyWalletHandler(), cb?.onSuccess(res)]);
              },
            }
          );
        default:
          return;
      }
    },

    async getTransactionsHandler(query?: any) {
      return getTransactionsHandler(ApiUrl.wallet.get_transaction, query);
    },
    async getMyWalletHandler() {
      return getMyWalletHandler(ApiUrl.wallet.get_my);
    },
  };
  return (
    <WalletContext.Provider
      value={{
        isTransactionLoading,
        isMyWalletLoading,
        myWallet,
        transactions,
        ...Handlers,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
}
