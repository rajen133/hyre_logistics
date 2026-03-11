import React, { useContext, useEffect, useRef, useState } from "react";
import {
  EmptyMessageComponent,
  MySegmented,
  PageTemplate,
  UserProfileCard,
  InfiniteScroll,
} from "components";
import { PageLinks } from "constant";
import { KycContext } from "context";
import { IKyc, KycStatusEnum, QueryNames } from "interfaces";
import { Outlet, useSearchParams } from "react-router-dom";
import { useQueryParams, useScreenSize } from "hooks";
import { capitalizeFirstLetter } from "utils";
import { Skeleton, Tooltip } from "antd";
import moment from "moment";

function KYCPage() {
  const [activeTab, setActiveTab] = useState<KycStatusEnum>(KycStatusEnum.PENDING);
  const { getListHandler, lists, isLoading, currentPage } = useContext(KycContext);
  const { isSmScreen } = useScreenSize();
  const totalDocs = lists?.totalDocs ?? (lists as any)?.total;
  useEffect(() => {
    (async () => {
      await getListHandler({
        ...(activeTab
          ? {
              status: activeTab,
            }
          : {}),
        page: 1,
        havePagination: true,
      });
    })();
  }, [activeTab]);
  const [query] = useSearchParams();
  const selectedId = query?.get(QueryNames.ID);
  const { goToKYCDetails } = useQueryParams();
  const lastTabRef = useRef(activeTab);

  useEffect(() => {
    if (isSmScreen) {
      return;
    }
    if (!lists || !Array.isArray(lists.docs)) return;

    const ids = lists.docs.map((d) => d._id);
    const tabChanged = lastTabRef.current !== activeTab;
    lastTabRef.current = activeTab;

    // If tab didn't change and selectedId belongs to this tab → do nothing
    if (!tabChanged && selectedId && ids.includes(selectedId)) {
      return;
    }

    // If no selectedId or selectedId doesn't belong to this tab or tab changed → select first item or undefined
    if (!selectedId || !ids.includes(selectedId) || tabChanged) {
      if (lists.docs.length > 0) {
        goToKYCDetails(lists.docs[0]._id);
      } else {
        goToKYCDetails("");
      }
    }
  }, [lists, selectedId, activeTab, isSmScreen]);

  const showTitleSkeleton = isLoading && typeof totalDocs !== "number";
  const titleBadge =
    typeof totalDocs === "number" ? (
      <Tooltip title={`Total: ${totalDocs}`}>
        <span className="text-[16px] font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-700">
          ({totalDocs})
        </span>
      </Tooltip>
    ) : showTitleSkeleton ? (
      <Skeleton.Button active size="small" shape="round" />
    ) : (
      <span className="text-[16px] font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-400">
        -
      </span>
    );

  const pageTitle = (
    <div className="flex items-center gap-2">
      <span>KYC</span>
      {titleBadge}
    </div>
  );

  return (
    <div
      className={
        "grid sm:grid-cols-[400px_auto] grid-cols-1 sm:h-full sm:min-h-0 sm:overflow-hidden gap-5"
      }
    >
      <PageTemplate
        transparentPage
        backLink={isSmScreen && PageLinks.dashboard.list}
        title={pageTitle}
      >
        <div className={"flex flex-col gap-5 sm:h-full sm:min-h-0 sm:overflow-hidden"}>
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

          <div
            id="scrollableDiv"
            className={"flex flex-col sm:h-full sm:min-h-0 sm:overflow-y-auto hide-scrollbar"}
          >
            <InfiniteScroll
              fetchHandler={async () => {
                await getListHandler({
                  ...(activeTab
                    ? {
                        status: activeTab,
                      }
                    : {}),
                  havePagination: true,
                  page: currentPage + 1,
                  savePrevState: true,
                });
              }}
              totalDocs={totalDocs ?? 0}
              totalLength={lists?.docs?.length || 0}
            >
              {isLoading ? (
                <div className={"flex flex-col gap-2 mt-1"}>
                  {new Array(5).fill("").map((e, key) => {
                    return (
                      <div key={key} className={"flex items-start gap-2"}>
                        <Skeleton.Avatar />
                        <Skeleton active paragraph={{ rows: 1, width: "full" }} />
                      </div>
                    );
                  })}
                </div>
              ) : lists?.docs?.length < 1 ? (
                <div>
                  <EmptyMessageComponent />
                </div>
              ) : (
                lists?.docs?.map((kyc, key) => {
                  const isActive = kyc?._id === selectedId;
                  return (
                    <UserDetails
                      isActive={isActive}
                      details={kyc}
                      onClick={() => goToKYCDetails(kyc?._id)}
                      key={key}
                    />
                  );
                })
              )}
            </InfiniteScroll>
          </div>
        </div>
      </PageTemplate>
      <div className={"sm:block hidden h-full min-h-0 overflow-y-auto hide-scrollbar"}>
        {selectedId ? (
          <Outlet />
        ) : (
          <div
            className={
              " h-full w-full rounded-3xl py-5 flex justify-center items-center text-gray-500"
            }
          >
            <span>Select a user card from the list on the left.</span>
          </div>
        )}
      </div>
    </div>
  );
}

const statusColorMap: Record<KycStatusEnum, string> = {
  PENDING: "bg-yellow-100 text-yellow-700",
  VERIFIED: "bg-green-100 text-green-700",
  REJECTED: "bg-red-100 text-red-700",
  NOT_SUBMITTED: "bg-yellow-100 text-yellow-700",
  FAILED: "bg-red-300 text-red-800",
};

const UserDetails = ({
  details,
  onClick,
  isActive,
}: {
  details: IKyc;
  onClick: () => void;
  isActive?: boolean;
}) => {
  return (
    <div
      onClick={onClick}
      className={`flex flex-col gap-2 rounded-lg cursor-pointer p-3 border 
        ${
          isActive ? "bg-ash-100 border-primary-300" : "bg-white border-gray-200 hover:bg-gray-50"
        }`}
    >
      {/* Top Row: Email + Status */}
      <div className="flex items-center justify-between">
        <div className="text-sm font-medium truncate">{details?.customerEmail || "N/A"}</div>

        <span
          className={`text-xs px-2 py-0.5 rounded-full font-medium ${
            statusColorMap[details.status]
          }`}
        >
          {details.status}
        </span>
      </div>

      {/* Name */}
      <div className="text-xs text-gray-600">{capitalizeFirstLetter(details?.legalName)}</div>

      {/* Warnings & Meta */}
      <div className="flex items-center justify-between text-xs text-gray-500">
        {details?.attemptedCount > 1 ? (
          <span className="text-red-600 font-medium">{details.attemptedCount} submissions</span>
        ) : (
          <span />
        )}

        <span>Updated {moment(details?.updatedAt).fromNow()}</span>
      </div>
    </div>
  );
};

export default KYCPage;
