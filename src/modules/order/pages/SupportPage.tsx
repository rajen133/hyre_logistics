import React, { useContext, useEffect, useState } from "react";
import {
  EmptyMessageComponent,
  LoadingAnimation,
  MySegmented,
  MyTab,
  PageTemplate,
} from "components";
import { PageLinks } from "constant";
import {
  AppIconType,
  ISupportThread,
  QueryNames,
  SupportChatStatusEnum,
  UserType,
} from "interfaces";
import { getIconsHandler } from "utils";
import { Outlet, useNavigate, useSearchParams } from "react-router-dom";
import { useAuthorization, useScreenSize } from "hooks";
import { SupportContext } from "../context";
import moment from "moment";

function SupportPage() {
  const [activeTab, setActiveTab] = useState<SupportChatStatusEnum>(
    SupportChatStatusEnum.OPEN,
  );
  const { getListHandler, lists, isLoading } = useContext(SupportContext);

  useEffect(() => {
    (async () => {
      await getListHandler({ status: activeTab });
    })();
  }, [activeTab]);
  const navigate = useNavigate();
  const [query] = useSearchParams();
  const { isSmScreen } = useScreenSize();

  const activityId = query.get(QueryNames.ACTIVITY_ID);
  const threadId = query.get(QueryNames.THREAD_ID);
  const orderId = query.get(QueryNames.ORDER_ID);
  const showDetails = !isSmScreen && (activityId || threadId || orderId);
  return (
    <PageTemplate backLink={PageLinks.dashboard.list} title={"Support"}>
      <div className={"flex flex-col gap-4 h-full overflow-y-scroll"}>
        <div className={"flex items-center justify-center"}>
          <MySegmented
            activeTab={activeTab}
            setActiveTab={(value: any) => setActiveTab(value)}
            tabs={[
              {
                key: SupportChatStatusEnum.OPEN,
                label: "Open",
              },
              {
                key: SupportChatStatusEnum.COMPLETED,
                label: "Completed",
              },
              {
                key: SupportChatStatusEnum.BLOCKED,
                label: "Blocked",
              },
            ]}
          />
        </div>
        {isLoading ? (
          <div className={"flex items-center justify-center h-full"}>
            <LoadingAnimation />
          </div>
        ) : lists?.docs?.length < 1 ? (
          <EmptyMessageComponent message={"No support chat"} />
        ) : (
          <div
            className={
              "grid sm:grid-cols-[300px_auto] grid-cols-1 h-full overflow-y-scroll gap-5"
            }
          >
            <div
              className={
                "flex flex-col h-full sm:border  rounded-md overflow-y-scroll"
              }
            >
              {lists?.docs?.map((thread, key) => {
                const isActive =
                  thread?._id === threadId ||
                  thread?.activity?._id == activityId;
                return (
                  <ThreadCard
                    isActive={isActive}
                    details={thread}
                    onClick={() =>
                      navigate(
                        isSmScreen
                          ? PageLinks.support.details_new({
                              thread: thread?._id,
                            })
                          : PageLinks.support.details({
                              thread: thread?._id,
                            }),
                      )
                    }
                    key={key}
                  />
                );
              })}
            </div>
            <div className={"h-full overflow-y-scroll"}>
              {showDetails && <Outlet />}
            </div>
          </div>
        )}
      </div>
    </PageTemplate>
  );
}

const ThreadCard = ({
  details,
  onClick,
  isActive,
}: {
  details: ISupportThread;
  onClick: () => any;
  isActive?: boolean;
}) => {
  const activity = details?.activity;
  const { currentRole } = useAuthorization();
  const isUser = currentRole === UserType.USER;
  const VendorIcon = getIconsHandler(AppIconType.PARCEL);
  return (
    <div
      onClick={onClick}
      className={`p-2 flex flex-col gap-1 border-b cursor-pointer ${isActive ? "bg-blue-500 text-white" : ""}`}
    >
      <div className={"flex items-start gap-2"}>
        <div className={"bg-black text-white p-2 rounded-full"}>
          <VendorIcon />
        </div>
        <div className={"flex flex-col w-full "}>
          <div className={"flex items-center justify-between"}>
            <span className={"text-lg font-medium"}>
              {!isUser
                ? `${activity.customer.name.first || ""} ${activity.customer.name.last || ""}`
                : activity?.vendor?.name}
            </span>
            <span className={"text-xs"}>
              {moment(details?.lastMessageAt)?.fromNow()}
            </span>
          </div>
          <span className={`text-xs ${isActive ? "" : " text-orange-500"}`}>
            {details?.activity?.activityID}
          </span>
          <span
            className={`text-sm ${isActive ? "text-gray-100" : " text-gray-500"}`}
          >
            {details?.lastMessage}
          </span>
        </div>
      </div>
    </div>
  );
};

export default SupportPage;
