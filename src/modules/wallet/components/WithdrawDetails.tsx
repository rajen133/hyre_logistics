import React from "react";
import moment from "moment";
import { IWithdraw, WalletOwnerTypeEnum, GeneralStatusEnum, WithdrawMethodEnum } from "interfaces";
import { commaSeparator, capitalizeFirstLetter, StatusColor } from "utils";
import { ViewFile } from "components";

const ownerTypeLabel: Record<WalletOwnerTypeEnum, string> = {
  [WalletOwnerTypeEnum.CUSTOMER]: "Customer",
  [WalletOwnerTypeEnum.VENDOR]: "Vendor",
  [WalletOwnerTypeEnum.HYRE]: "Hyre",
};

const methodLabel: Record<WithdrawMethodEnum, string> = {
  [WithdrawMethodEnum.BANK]: "Bank",
  [WithdrawMethodEnum.ESEWA]: "eSewa",
  [WithdrawMethodEnum.KHALTI]: "Khalti",
  [WithdrawMethodEnum.QR]: "QR",
};

function WithdrawDetails({ details }: { details: IWithdraw }) {
  const ownerType = details?.ownerType || WalletOwnerTypeEnum.CUSTOMER;
  const method = details?.withdrawnTo?.method;
  const ownerName = (() => {
    const owner = details?.owner as unknown as
      | { legalName?: string; name?: string | { first?: string; last?: string } }
      | undefined;

    if (ownerType === WalletOwnerTypeEnum.VENDOR) {
      if (typeof owner?.name === "string") return owner.name;
      return (
        owner?.legalName ||
        `${owner?.name?.first || "N/A"} ${owner?.name?.last || ""}`.trim() ||
        "N/A"
      );
    }

    if (typeof owner?.name === "string") return owner.name;
    return `${owner?.name?.first || "N/A"} ${owner?.name?.last || ""}`.trim();
  })();
  const withdrawMethod = method ? methodLabel[method] : "N/A";

  return (
    <div className={"flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm"}>
      <div className={"flex items-start justify-between gap-4 border-b pb-4"}>
        <div className={"flex flex-col gap-1"}>
          <div className={"text-xs uppercase tracking-wide text-gray-500"}>Withdraw Request</div>
          <div className={"text-lg font-semibold text-gray-900"}>{details?._id || "N/A"}</div>
          <div className={"text-sm text-gray-500"}>
            {moment(details?.createdAt).format("YYYY-MM-DD hh:mm A")}
          </div>
        </div>
        <div
          style={{ background: StatusColor?.[details?.status || GeneralStatusEnum.PENDING] }}
          className={"rounded-md px-3 py-1 text-sm font-medium text-white"}
        >
          {capitalizeFirstLetter(details?.status || GeneralStatusEnum.PENDING)}
        </div>
      </div>

      <div className={"grid gap-4 sm:grid-cols-2"}>
        <div>
          <div className={"text-xs uppercase tracking-wide text-gray-500"}>Requested By</div>
          <div className={"mt-1 font-medium text-gray-900"}>{ownerName}</div>
          <div className={"text-sm text-gray-500"}>{ownerTypeLabel[ownerType]}</div>
        </div>
        <div>
          <div className={"text-xs uppercase tracking-wide text-gray-500"}>Withdraw Method</div>
          <div className={"mt-1 font-medium text-gray-900"}>{withdrawMethod}</div>
          <div className={"text-sm text-gray-500"}>
            {details?.withdrawnTo?.bankName || details?.withdrawnTo?.mobileNumber || "N/A"}
          </div>
        </div>
        <div>
          <div className={"text-xs uppercase tracking-wide text-gray-500"}>Requested Amount</div>
          <div className={"mt-1 font-medium text-gray-900"}>
            Rs. {commaSeparator(details?.requestedAmount)}
          </div>
        </div>
        <div>
          <div className={"text-xs uppercase tracking-wide text-gray-500"}>Withdraw Amount</div>
          <div className={"mt-1 font-medium text-gray-900"}>
            Rs. {commaSeparator(details?.withdrawAmount)}
          </div>
        </div>
      </div>

      <div className={"grid gap-4 sm:grid-cols-2"}>
        <div>
          <div className={"text-xs uppercase tracking-wide text-gray-500"}>Reason</div>
          <div className={"mt-1 whitespace-pre-wrap text-gray-900"}>
            {details?.customerReason || "N/A"}
          </div>
        </div>
        <div>
          <div className={"text-xs uppercase tracking-wide text-gray-500"}>Admin Remarks</div>
          <div className={"mt-1 whitespace-pre-wrap text-gray-900"}>
            {details?.adminRemarks || "N/A"}
          </div>
        </div>
      </div>

      <div className={"grid gap-4 sm:grid-cols-2"}>
        <div>
          <div className={"text-xs uppercase tracking-wide text-gray-500"}>Destination</div>
          <div className={"mt-1 text-gray-900"}>
            {details?.withdrawnTo?.bankName ? (
              <div className={"flex flex-col"}>
                <span>{details.withdrawnTo.bankName}</span>
                <span>Name: {details.withdrawnTo.bankAccountName || "N/A"}</span>
                <span>A/C No: {details.withdrawnTo.bankAccountNumber || "N/A"}</span>
              </div>
            ) : (
              <div className={"flex flex-col"}>
                <span>{details?.withdrawnTo?.mobileNumber || "N/A"}</span>
                <span>{details?.withdrawnTo?.qrImage ? "QR provided" : ""}</span>
              </div>
            )}
          </div>
        </div>
        <div>
          <div className={"text-xs uppercase tracking-wide text-gray-500"}>Wallet Balance</div>
          <div className={"mt-1 text-gray-900"}>Rs. {commaSeparator(details?.atmBalance)}</div>
        </div>
      </div>

      <div className={"grid gap-4 sm:grid-cols-2"}>
        <div>
          <div className={"text-xs uppercase tracking-wide text-gray-500"}>Requested At</div>
          <div className={"mt-1 text-gray-900"}>
            {details?.createdAt ? moment(details.createdAt).format("YYYY-MM-DD hh:mm A") : "N/A"}
          </div>
        </div>
        <div>
          <div className={"text-xs uppercase tracking-wide text-gray-500"}>Updated At</div>
          <div className={"mt-1 text-gray-900"}>
            {details?.updatedAt ? moment(details.updatedAt).format("YYYY-MM-DD hh:mm A") : "N/A"}
          </div>
        </div>
      </div>

      <div className={"grid gap-4 sm:grid-cols-2"}>
        <div>
          <div className={"text-xs uppercase tracking-wide text-gray-500"}>Proof of Payment</div>
          <div className={"mt-2 text-gray-900"}>
            {details?.proofOfPayment && details?.proofOfPayment?.length > 0 ? (
              <ViewFile
                className={"max-w-[60px] max-h-[60px] rounded-md"}
                name={details.proofOfPayment}
              />
            ) : (
              <>N/A</>
            )}
          </div>
        </div>
        <div>
          <div className={"text-xs uppercase tracking-wide text-gray-500"}>Request ID</div>
          <div className={"mt-1 break-all text-gray-900"}>{details?._id || "N/A"}</div>
        </div>
      </div>
    </div>
  );
}

export default WithdrawDetails;
