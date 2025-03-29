import React, { useContext, useEffect } from "react";
import { LoadingAnimation, PageTemplate } from "components";
import { PageLinks } from "constant";
import { KycContext } from "../context";
import { useAuthorization, useQueryParams } from "hooks";
import { AppIconType, KycStatusEnum } from "interfaces";
import { useNavigate } from "react-router-dom";
import { getIconsHandler } from "utils";
import { Alert } from "antd";
import { KYC_MESSAGE } from "../helpers";
import { KYCDetails } from "../components";

function MyKycPage() {
  const { getMyKycHandler, isMyKycLoading, myKyc } = useContext(KycContext);
  const { kycStatus } = useAuthorization();
  const navigate = useNavigate();
  const isSubmitted = kycStatus !== KycStatusEnum.NOT_SUBMITTED;
  useEffect(() => {
    (async () => {
      if (isSubmitted) {
        await getMyKycHandler();
      } else {
        navigate(PageLinks.kyc.edit);
      }
    })();
  }, [isSubmitted]);
  const { getResponsiveBackLink } = useQueryParams();

  const message = KYC_MESSAGE?.[myKyc?.status];
  const EditIcon = getIconsHandler(AppIconType.EDIT);
  return (
    <PageTemplate backLink={getResponsiveBackLink()} title={"My KYC"}>
      {isMyKycLoading ? (
        <div className={"flex items-center justify-center h-full"}>
          <LoadingAnimation />
        </div>
      ) : (
        <div className={"flex flex-col gap-5"}>
          <Alert
            showIcon
            type={
              myKyc?.status === "VERIFIED"
                ? "success"
                : myKyc?.status === "FAILED"
                  ? "error"
                  : "warning"
            }
            description={
              <div className={"flex flex-col gap-1"}>
                <span>{message?.description}</span>
                {myKyc?.status !== KycStatusEnum.VERIFIED &&
                  myKyc?.adminRemarks && (
                    <span className={"text-red-500"}>
                      Admin remarks: {myKyc?.adminRemarks}
                    </span>
                  )}
              </div>
            }
            message={
              <div className={"flex items-center justify-between"}>
                <span>{message?.title}</span>
                {myKyc?.status != KycStatusEnum.VERIFIED && (
                  <div
                    className={"cursor-pointer"}
                    onClick={() => navigate(PageLinks.kyc.edit)}
                  >
                    <EditIcon />
                  </div>
                )}
              </div>
            }
          />
          <KYCDetails details={myKyc} />
        </div>
      )}
    </PageTemplate>
  );
}

export default MyKycPage;
