import React, { useContext, useEffect, useRef } from "react";
import { getIconsHandler } from "utils";
import { AppIconType, QueryNames, TransactionCategoryEnum } from "interfaces";
import { MyButton } from "components";
import { TransactionDetails } from "../components";
import { TransactionContext } from "context";
import { useNavigate, useSearchParams } from "react-router-dom";
import { PageLinks } from "constant";
import { useHyreAnalytics } from "../../../hooks/useHyreAnalytics";

const PaymentStatusPage = () => {
  const [query] = useSearchParams();
  const status = query.get(QueryNames.STATUS); // 1: success, 2: failed
  const message = query?.get(QueryNames.MESSAGE);
  const id = query?.get(QueryNames.ID);
  const CheckIcon = getIconsHandler(AppIconType.CHECK_CIRCLE);
  const CrossIcon = getIconsHandler(AppIconType.CLOSE_FILL);
  const { details, isDetailsLoading, getDetailsHandler } = useContext(TransactionContext);
  const navigate = useNavigate();
  const {
    trackPendingPaymentFailed,
    trackPendingPaymentSucceeded,
    trackPendingWalletLoadCompleted,
  } = useHyreAnalytics();
  const getDetailsHandlerRef = useRef(getDetailsHandler);

  getDetailsHandlerRef.current = getDetailsHandler;

  useEffect(() => {
    if (status != "1" || !id) return;
    void (async () => {
      await getDetailsHandlerRef.current(id);
    })();
  }, [id, status]);

  useEffect(() => {
    if (status !== "1" || !details) return;

    if (
      details.transactionCategory === TransactionCategoryEnum.WALLET_LOAD_ESEWA ||
      details.transactionCategory === TransactionCategoryEnum.WALLET_LOAD_KHALTI ||
      details.transactionCategory === TransactionCategoryEnum.WALLET_LOAD_CONNECTIPS
    ) {
      trackPendingWalletLoadCompleted();
      return;
    }

    trackPendingPaymentSucceeded();
  }, [status, trackPendingPaymentSucceeded, trackPendingWalletLoadCompleted, details]);

  useEffect(() => {
    if (status === "1") return;

    const normalizedMessage = String(message ?? "")
      .trim()
      .toLowerCase();
    const errorCode = normalizedMessage.includes("cancel") ? "cancelled" : "payment_failed";

    trackPendingPaymentFailed(errorCode);
  }, [message, status, trackPendingPaymentFailed]);

  const isSuccess = status == "1" && id;

  return (
    <div className="h-full w-full flex items-center justify-center ">
      {isDetailsLoading ? (
        <div>Loading...</div>
      ) : (
        <div>
          <div
            className={
              "flex flex-col gap-5  bg-white p-5 rounded-md sm:max-w-[500px] min-w-[400px] w-full"
            }
          >
            <div className={"flex flex-col gap-2 items-center "}>
              {isSuccess ? (
                <CheckIcon className={"text-[3rem] text-green-500"} />
              ) : (
                <CrossIcon className={"text-[3rem] text-red-500"} />
              )}
              <span className={"font-medium text-lg"}>
                {isSuccess ? "Transaction Success" : "Transaction Failed"}{" "}
              </span>
            </div>
            {isSuccess ? (
              <TransactionDetails details={details} />
            ) : (
              <span className={"text-gray-500 text-center"}>
                {message || "Something went wrong"}
              </span>
            )}
            <div className={"border-t pt-5 border-dashed mt-2"}>
              <MyButton onClick={() => navigate(PageLinks.dashboard.list)} block name={"Done"} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentStatusPage;
