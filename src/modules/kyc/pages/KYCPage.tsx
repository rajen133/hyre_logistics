import React, { useContext, useEffect, useState } from "react";
import { MyTab, PageTemplate } from "components";
import { PageLinks } from "constant";
import { KycContext } from "../context";
import { IKyc, KycStatusEnum, ParamsNames } from "interfaces";
import { Outlet, useNavigate, useParams } from "react-router-dom";
import { useScreenSize } from "hooks";
import { capitalizeFirstLetter } from "utils";
import { KYC_MESSAGE } from "../helpers";

function KYCPage() {
  const [activeTab, setActiveTab] = useState<KycStatusEnum>(KycStatusEnum.ALL);
  const { getListHandler, lists, isLoading } = useContext(KycContext);

  useEffect(() => {
    (async () => {
      let query: any = {
        status: activeTab,
      };
      if (activeTab === KycStatusEnum.ALL) {
        query = {};
      }

      await getListHandler(query);
    })();
  }, [activeTab]);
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
                key: KycStatusEnum.ALL,
                label: "All",
              },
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
              <span className={"text-center mt-5"}>Loading...</span>
            ) : lists?.docs?.length < 1 ? (
              <span className={"text-center mt-5"}>No data</span>
            ) : (
              lists?.docs?.map((kyc, key) => {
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
  const StatusDetails = KYC_MESSAGE?.[details?.status];

  return (
    <div
      className={`flex flex-col gap-1 cursor-pointer border-b p-2  ${isActive ? "bg-blue-500 text-white" : ""}`}
      onClick={onClick}
    >
      <div className={"flex items-center justify-between"}>
        <span className="text-sm ">{details?.legalName}</span>
        <div className={"flex items-start"}>
          <div
            className={"px-2 py-1 text-xs rounded-md"}
            style={{
              backgroundColor: StatusDetails?.color,
              color: "white",
            }}
          >
            {capitalizeFirstLetter(details?.status)}
          </div>
        </div>
      </div>

      <span className="text-xs  ">
        Submissions count: {details?.attemptedKYC || 1}
      </span>
    </div>
  );
};

export default KYCPage;
