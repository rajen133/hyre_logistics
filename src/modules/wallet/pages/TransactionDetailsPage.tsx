import React, { useContext, useEffect } from "react";
import { MyModal } from "components";
import { PageLinks } from "constant";
import { ParamsNames } from "interfaces";
import { TransactionContext } from "../context";
import { useNavigate, useParams } from "react-router-dom";
import { TransactionDetails } from "../components";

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
      {isDetailsLoading ? (
        <div className={"text-center text-gray-500"}>
          Loading please wait...
        </div>
      ) : (
        <TransactionDetails details={details} />
      )}
    </MyModal>
  );
}

export default TransactionDetailsPage;
