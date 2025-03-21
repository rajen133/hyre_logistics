import React, { useContext, useEffect } from "react";
import { MyModal } from "components";
import { PageLinks } from "constant";
import { ParamsNames } from "interfaces";
import { TransactionContext } from "../context";
import { useNavigate, useParams } from "react-router-dom";

function TransactionDetailsPage() {
  const { isDetailsLoading, details, getDetailsHandler } =
    useContext(TransactionContext);
  const params = useParams<ParamsNames>();
  const id = params.ID;

  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      if (!id) return;
      await getDetailsHandler(id);
    })();
  }, [id]);

  return (
    <MyModal
      title={"Transactions Details"}
      onCancel={() => navigate(PageLinks.wallet.transaction)}
    >
      <div className="">
        {/* Transaction ID and UUID */}
        <div className="border-b border-gray-100 pb-2 mb-2">
          <div className="text-gray-500 text-sm">Transaction ID:</div>
          <div className="font-semibold text-lg">{details?.transactionID}</div>
          <div className="text-gray-500 text-xs">UUID: {details?.uuid}</div>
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

        {/* Transaction Type, Amount, Category, and Service */}
        <div className="flex justify-between items-center mb-2">
          <div>
            <div className="text-gray-500 text-sm">Transaction Type:</div>
            <div className="font-medium">{details?.transactionType}</div>
          </div>
          <div>
            <div className="text-gray-500 text-sm">Amount:</div>
            <div className="font-medium">Rs. {details?.amount?.toFixed(2)}</div>
          </div>
        </div>

        <div className="flex justify-between items-center mb-2">
          <div>
            <div className="text-gray-500 text-sm">Category:</div>
            <div className="font-medium">{details?.transactionCategory}</div>
          </div>
          <div>
            <div className="text-gray-500 text-sm">Service:</div>
            <div className="font-medium">{details?.service}</div>
          </div>
        </div>

        {/* Main Balance, Status, and Settlement */}
        <div className="border-t border-gray-100 pt-2 mb-2">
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

        {/* Description and Remarks */}
        <div className="border-t border-gray-100 pt-2">
          <div className="text-gray-500 text-sm">Description:</div>
          <div className="font-medium">{details?.description || "-"}</div>
          <div className="text-gray-500 text-sm mt-1">Remarks:</div>
          <div className="font-medium">{details?.remarks || "-"}</div>
        </div>
      </div>
    </MyModal>
  );
}

export default TransactionDetailsPage;
