import React from "react";
import { ITransaction, TransactionTypeEnum } from "interfaces";
import { commaSeparator } from "utils";

function TransactionDetails({ details }: { details: ITransaction }) {
  const isIncome = details?.transactionType === TransactionTypeEnum.CR;

  return (
    <div className="flex flex-col gap-5 border p-5 rounded-md">
      <div className="border-b border-gray-100 pb-2 mb-2 flex items-center justify-between">
        {/* Transaction ID and UUID */}
        <div className={"flex flex-col gap-1"}>
          <div className="text-gray-500 text-sm">Transaction ID:</div>
          <div className="font-semibold text-lg">
            {details?.transactionID || "N/A"}
          </div>
          <div className="text-gray-500 text-xs">
            UUID: {details?.uuid || "N/A"}
          </div>
        </div>
        <div className={"flex flex-col gap-2"}>
          <div className={`text-gray-500 text-sm`}>Amount:</div>
          <div
            className={`font-bold ${isIncome ? "text-green-500" : "text-red-500"}`}
          >
            Rs. {commaSeparator(details?.amount)}
          </div>
        </div>
      </div>

      {/* Main Balance, Status, and Settlement */}
      <div className="border-b border-gray-100 pb-2 mb-2">
        <div className="flex justify-between items-center">
          <div className={"flex flex-col gap-2"}>
            <div className="text-gray-500 text-sm">Main Balance:</div>
            <div className="font-medium">
              Rs. {commaSeparator(details?.atm?.mainBalance)}
            </div>
          </div>
          <div className={"flex flex-col gap-2"}>
            <div className="text-gray-500 text-sm">Status:</div>
            <div className={`font-medium `}>
              {details?.transactionStatus || "N/A"}
            </div>
          </div>
          <div className={"flex flex-col gap-2"}>
            <div className="text-gray-500 text-sm">Settlement:</div>
            <div className="font-medium">
              {details?.settlementStatus || "N/A"}
            </div>
          </div>
        </div>
      </div>

      <div className="flex sm:flex-row flex-col gap-5 sm:justify-between sm:items-center mb-2">
        <div className={"flex flex-col gap-2"}>
          <div className="text-gray-500 text-sm">Transaction Type:</div>
          <div className="font-medium">{details?.transactionType || "N/A"}</div>
        </div>
        <div className={"flex flex-col gap-2"}>
          <div className="text-gray-500 text-sm">Category:</div>
          <div className="font-medium">
            {details?.transactionCategory || "N/A"}
          </div>
        </div>
        <div className={"flex flex-col gap-2"}>
          <div className="text-gray-500 text-sm">Service:</div>
          <div className="font-medium">{details?.service || "N/A"}</div>
        </div>
      </div>

      {/* Description and Remarks */}
      <div className="border-t border-gray-100 pt-2 flex flex-col gap-5">
        <div className={"flex flex-col gap-2"}>
          <div className="text-gray-500 text-sm">Description:</div>
          <div className="font-medium">{details?.description || "N/A"}</div>
        </div>
        <div className={"flex flex-col gap-2"}>
          <div className="text-gray-500 text-sm">Remarks:</div>
          <div className="font-medium">{details?.remarks || "N/A"}</div>
        </div>
      </div>
    </div>
  );
}

export default TransactionDetails;
