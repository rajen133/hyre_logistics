import React from "react";
import { ITransaction, TransactionTypeEnum } from "interfaces";

function TransactionDetails({ details }: { details: ITransaction }) {
  const isIncome = details?.transactionType === TransactionTypeEnum.CR;

  return (
    <div className="">
      <div className="border-b border-gray-100 pb-2 mb-2 flex items-center justify-between">
        {/* Transaction ID and UUID */}
        <div>
          <div className="text-gray-500 text-sm">Transaction ID:</div>
          <div className="font-semibold text-lg">{details?.transactionID}</div>
          <div className="text-gray-500 text-xs">UUID: {details?.uuid}</div>
        </div>
        <div>
          <div className={`text-gray-500 text-sm`}>Amount:</div>
          <div
            className={`font-medium ${isIncome ? "text-green-500" : "text-red-500"}`}
          >
            Rs. {details?.amount?.toFixed(2)}
          </div>
        </div>
      </div>

      {/* Owner and Second Party */}
      {/*<div className="flex justify-between items-center mb-2">*/}
      {/*  <div>*/}
      {/*    <div className="text-gray-500 text-sm">Owner Type:</div>*/}
      {/*    <div className="font-medium">{details?.ownerType}</div>*/}
      {/*  </div>*/}
      {/*  <div>*/}
      {/*    <div className="text-gray-500 text-sm">Second Party:</div>*/}
      {/*    <div className="font-medium">{details?.secondParty || "-"}</div>*/}
      {/*  </div>*/}
      {/*</div>*/}

      {/* Main Balance, Status, and Settlement */}
      <div className="border-b border-gray-100 pb-2 mb-2">
        <div className="flex justify-between items-center">
          <div>
            <div className="text-gray-500 text-sm">Main Balance:</div>
            <div className="font-medium">
              Rs. {details?.atm?.mainBalance.toFixed(2)}
            </div>
          </div>
          <div>
            <div className="text-gray-500 text-sm">Status:</div>
            <div className={`font-medium `}>{details?.transactionStatus}</div>
          </div>
          <div>
            <div className="text-gray-500 text-sm">Settlement:</div>
            <div className="font-medium">{details?.settlementStatus}</div>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center mb-2">
        <div>
          <div className="text-gray-500 text-sm">Transaction Type:</div>
          <div className="font-medium">{details?.transactionType}</div>
        </div>
        <div>
          <div className="text-gray-500 text-sm">Category:</div>
          <div className="font-medium">{details?.transactionCategory}</div>
        </div>
        <div>
          <div className="text-gray-500 text-sm">Service:</div>
          <div className="font-medium">{details?.service}</div>
        </div>
      </div>

      {/* Description and Remarks */}
      <div className="border-t border-gray-100 pt-2">
        <div className="text-gray-500 text-sm">Description:</div>
        <div className="font-medium">{details?.description || "-"}</div>
        <div className="text-gray-500 text-sm mt-1">Remarks:</div>
        <div className="font-medium">{details?.remarks || "-"}</div>
      </div>
    </div>
  );
}

export default TransactionDetails;
