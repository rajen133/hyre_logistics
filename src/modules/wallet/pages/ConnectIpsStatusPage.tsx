import React, { useContext, useEffect, useMemo, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { Api } from "services";
import { ApiUrl } from "constant";
import { MyButton } from "components";
import { TransactionContext } from "context";
import { TransactionDetails } from "../components";

type ConnectIpsStatus =
  | "SUCCESS"
  | "FAILED"
  | "ERROR"
  | "INCOMPLETE"
  | "PENDING";

const getTxnIdFromSearch = (query: URLSearchParams) => {
  return (
    query.get("txnId") ||
    query.get("TXNID") ||
    query.get("TxnId") ||
    ""
  );
};

const ConnectIpsStatusPage = () => {
  const [query] = useSearchParams();
  const location = useLocation();
  const { getApi, postApi } = Api();
  const { details, getDetailsHandler, isDetailsLoading } =
    useContext(TransactionContext);

  const [status, setStatus] = useState<ConnectIpsStatus>("PENDING");
  const [statusDesc, setStatusDesc] = useState<string>("");
  const [transactionId, setTransactionId] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");

  const txnId = useMemo(() => getTxnIdFromSearch(query), [query]);
  const redirectError = useMemo(() => query.get("error") || "", [query]);
  const isSuccessRoute = location.pathname.includes(
    "/wallet/load/connectips/success",
  );

  const fetchStatus = async () => {
    if (!txnId) return;
    setLoading(true);
    try {
      const res = await getApi(ApiUrl.wallet.get_connectipsStatus(txnId));
      const data = res?.data || {};
      setStatus(data?.status || "PENDING");
      setStatusDesc(data?.statusDesc || "");
      setTransactionId(data?.transactionId || "");
      if (data?.transactionId) {
        await getDetailsHandler(data?.transactionId);
      }
    } catch (err: any) {
      setError(err?.message || "Unable to confirm ConnectIPS payment.");
    } finally {
      setLoading(false);
    }
  };

  const confirmAgain = async () => {
    if (!txnId) return;
    setLoading(true);
    try {
      const res = await postApi(ApiUrl.wallet.post_connectipsConfirm, {
        txnId,
      });
      const data = res?.data || {};
      setStatus(data?.status || "PENDING");
      setStatusDesc(data?.statusDesc || "");
      setTransactionId(data?.transactionId || "");
      if (data?.transactionId) {
        await getDetailsHandler(data?.transactionId);
      }
    } catch (err: any) {
      setError(err?.message || "Unable to confirm ConnectIPS payment.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!txnId) {
      setError(
        redirectError
          ? `ConnectIPS redirect error: ${redirectError}`
          : "Missing TXNID from ConnectIPS redirect.",
      );
      return;
    }
    confirmAgain();
  }, [txnId]);

  const showRetry = status === "PENDING" || status === "INCOMPLETE";
  const showSuccess =
    status === "SUCCESS" && transactionId && details && !isDetailsLoading;
  const showFailure =
    status === "FAILED" || status === "ERROR" || status === "INCOMPLETE";

  return (
    <div className="h-full w-full flex items-center justify-center ">
      <div>
        <div className="flex flex-col gap-5 bg-white p-5 rounded-md sm:max-w-[520px] min-w-[400px] w-full">
          <div className="flex flex-col gap-2 items-center ">
            <span className="font-medium text-lg">
              {isSuccessRoute ? "ConnectIPS Payment Status" : "Payment Status"}
            </span>
          </div>

          {error && (
            <span className="text-red-500 text-center">{error}</span>
          )}

          {loading && <div className="text-center">Checking status...</div>}

          {!loading && !error && (
            <>
              {showSuccess && <TransactionDetails details={details} />}

              {!showSuccess && (
                <span className="text-gray-500 text-center">
                  {statusDesc ||
                    (showFailure
                      ? "Transaction failed."
                      : "Transaction pending.")}
                </span>
              )}
              {status === "SUCCESS" && isDetailsLoading && (
                <div className="text-center">Loading transaction details...</div>
              )}
            </>
          )}

          <div className="border-t pt-5 border-dashed mt-2 flex gap-3">
            {showRetry && (
              <MyButton
                onClick={confirmAgain}
                name={loading ? "Checking..." : "Retry confirmation"}
                disabled={loading}
                block
              />
            )}
            {!showRetry && (
              <MyButton
                onClick={fetchStatus}
                name={loading ? "Checking..." : "Refresh status"}
                disabled={loading}
                block
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConnectIpsStatusPage;
