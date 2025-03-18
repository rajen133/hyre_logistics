import React, { useContext, useEffect, useState } from "react";
import { MyTab, PageTemplate } from "components";
import { PageLinks } from "constant";
import { KycContext } from "../context";
import { IKyc, KycStatusEnum, ParamsNames } from "interfaces";
import { Outlet, useNavigate, useParams } from "react-router-dom";
import { useScreenSize } from "hooks";

function KYCPage() {
  const [activeTab, setActiveTab] = useState<KycStatusEnum>(
    KycStatusEnum.PENDING,
  );
  const { getListHandler, lists, isLoading } = useContext(KycContext);

  useEffect(() => {
    (async () => {
      await getListHandler();
    })();
  }, []);
  const navigate = useNavigate();
  const params = useParams<ParamsNames>();
  const selectedId = params?.ID;
  const { isSmScreen } = useScreenSize();
  return (
    <PageTemplate backLink={PageLinks.dashboard.list} title={"KYC"}>
      <div className={"flex flex-col h-full overflow-y-scroll"}>
        <div className={"flex items-center justify-center"}>
          <MyTab
            activeTab={activeTab}
            setActiveTab={(value: any) => setActiveTab(value)}
            tabs={[
              {
                key: KycStatusEnum.PENDING,
                label: "Pending",
              },
              {
                key: KycStatusEnum.REJECTED,
                label: "Rejected",
              },
              {
                key: KycStatusEnum.FAILED,
                label: "Failed",
              },
              {
                key: KycStatusEnum.VERIFIED,
                label: "Verified",
              },
            ]}
          />
        </div>
        <div
          className={
            "grid sm:grid-cols-[300px_auto] grid-cols-1 h-full overflow-y-scroll gap-5"
          }
        >
          <div
            className={
              "flex flex-col bg-white h-full sm:border  rounded-md overflow-y-scroll"
            }
          >
            {isLoading ? (
              <span className={"text-center"}>Loading...</span>
            ) : lists?.kycs?.length < 0 ? (
              <span className={"text-center"}>No data</span>
            ) : (
              lists?.kycs?.map((kyc, key) => {
                const isActive = kyc?._id == selectedId;
                return (
                  <UserDetails
                    isActive={isActive}
                    details={kyc}
                    onClick={() =>
                      navigate(
                        isSmScreen
                          ? PageLinks.kyc.details_new(kyc?._id)
                          : PageLinks.kyc.details(kyc?._id),
                      )
                    }
                    key={key}
                  />
                );
              })
            )}
          </div>
          <div className={"h-full overflow-y-scroll"}>
            <Outlet />
          </div>
        </div>
      </div>
    </PageTemplate>
  );
}

const UserDetails = ({
  details,
  onClick,
  isActive,
}: {
  details: IKyc;
  onClick: () => any;
  isActive?: boolean;
}) => {
  return (
    <div
      onClick={onClick}
      className={`flex flex-col gap-2 text-sm cursor-pointer p-2 border-b ${isActive ? "bg-blue-500 text-white" : ""}`}
    >
      <div>{details?.customer}</div>
      {/*  TODO: add details*/}
    </div>
  );
};

export default KYCPage;
