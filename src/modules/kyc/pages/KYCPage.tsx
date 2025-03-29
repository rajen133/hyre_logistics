import React, { useContext, useEffect, useState } from "react";
import {
  EmptyMessageComponent,
  LoadingAnimation,
  MySegmented,
  PageTemplate,
  UserProfileCard,
} from "components";
import { PageLinks } from "constant";
import { KycContext } from "../context";
import { IKyc, KycStatusEnum, ParamsNames, QueryNames } from "interfaces";
import { Outlet, useParams, useSearchParams } from "react-router-dom";
import { useQueryParams } from "hooks";
import { capitalizeFirstLetter } from "utils";

function KYCPage() {
  const [activeTab, setActiveTab] = useState<KycStatusEnum>(
    KycStatusEnum.PENDING,
  );
  const { getListHandler, lists, isLoading } = useContext(KycContext);

  useEffect(() => {
    (async () => {
      await getListHandler({
        status: activeTab,
      });
    })();
  }, [activeTab]);
  const [query] = useSearchParams();
  const selectedId = query?.get(QueryNames.ID);
  const { goToKYCDetails } = useQueryParams();
  return (
    <PageTemplate backLink={PageLinks.dashboard.list} title={"KYC"}>
      <div className={"flex flex-col gap-5 h-full overflow-y-scroll"}>
        <div className={"flex items-center justify-center"}>
          <MySegmented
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
        {isLoading ? (
          <LoadingAnimation />
        ) : lists?.docs?.length < 1 ? (
          <EmptyMessageComponent />
        ) : (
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
              {lists?.docs?.map((kyc, key) => {
                const isActive = kyc?._id == selectedId;
                return (
                  <UserDetails
                    isActive={isActive}
                    details={kyc}
                    onClick={() => goToKYCDetails(kyc?._id)}
                    key={key}
                  />
                );
              })}
            </div>
            {selectedId && (
              <div className={"h-full overflow-y-scroll"}>
                <Outlet />
              </div>
            )}
          </div>
        )}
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
      className={`flex flex-col gap-1 cursor-pointer border-b p-2  ${isActive ? "bg-blue-500 text-white" : ""}`}
      onClick={onClick}
    >
      <div className={"flex items-center justify-between"}>
        <UserProfileCard
          name={{ first: capitalizeFirstLetter(details?.legalName) }}
        />
      </div>

      <span className={`text-xs ${isActive ? "text-white" : "text-gray-500"}`}>
        Submissions count: {details?.attemptedKYC || 1}
      </span>
    </div>
  );
};

export default KYCPage;
