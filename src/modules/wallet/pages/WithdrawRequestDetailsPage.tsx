import React, { useContext, useEffect } from "react";
import { EmptyMessageComponent, LoadingAnimation, PageTemplate } from "components";
import { PageLinks } from "constant";
import { ParamsNames } from "interfaces";
import { WithdrawContext } from "context";
import { useParams } from "react-router-dom";
import { WithdrawDetails } from "../components";

function WithdrawRequestDetailsPage() {
  const { isDetailsLoading, details, getDetailsHandler } = useContext(WithdrawContext);
  const params = useParams<ParamsNames>();
  const id = params.ID;

  useEffect(() => {
    void (async () => {
      if (!id) return;
      await getDetailsHandler(id);
    })();
  }, [id]);

  return (
    <PageTemplate backLink={PageLinks.wallet.withdrawRequest} title={"Withdraw Request Details"}>
      <div className={"w-full flex items-center justify-center h-full"}>
        <div className={"sm:w-[900px] w-full h-full mt-10"}>
          {isDetailsLoading ? (
            <LoadingAnimation />
          ) : !details ? (
            <EmptyMessageComponent message={"Withdraw request not found."} />
          ) : (
            <WithdrawDetails details={details} />
          )}
        </div>
      </div>
    </PageTemplate>
  );
}

export default WithdrawRequestDetailsPage;
