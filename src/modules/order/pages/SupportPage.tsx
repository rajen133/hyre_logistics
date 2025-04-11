import React, { useContext, useEffect, useState } from "react";
import {
  EmptyMessageComponent,
  LoadingAnimation,
  MySegmented,
  MyTab,
  PageTemplate,
  UserIconPlaceholder,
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
import { useAuthorization, useQueryParams, useScreenSize } from "hooks";
import { SupportContext } from "../context";
import moment from "moment";

function SupportPage() {
  const [activeTab, setActiveTab] = useState<SupportChatStatusEnum>(
    SupportChatStatusEnum.OPEN,
  );
  const { getListHandler, lists, isLoading } = useContext(SupportContext);
  const { goToSupportDetails } = useQueryParams();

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
    <div
      className={
        "grid sm:grid-cols-[400px_auto] grid-cols-1 h-full overflow-y-scroll gap-5"
      }
    >
      <div className={"flex flex-col gap-5 h-full overflow-scroll"}>
        <div>
          <span className={"font-bold text-xl"}>Support</span>
        </div>
        <div className={"flex flex-col gap-2"}>
          <div className={"flex justify-center"}>
            <MySegmented
              activeTab={activeTab}
              setActiveTab={(value: any) => setActiveTab(value)}
              tabs={[
                {
                  key: SupportChatStatusEnum.ARCHIVED,
                  label: "All",
                },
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

          <div className={"flex flex-col h-full"}>
            {lists?.docs?.map((thread, key) => {
              const isActive =
                thread?._id === threadId || thread?.activity?._id == activityId;
              return (
                <ThreadCard
                  isActive={isActive}
                  details={thread}
                  onClick={() => {
                    goToSupportDetails({
                      thread: thread?._id,
                    });
                  }}
                  key={key}
                />
              );
            })}
          </div>
        </div>
      </div>
      <div className={"sm:block hidden h-full overflow-y-scroll"}>
        {showDetails ? (
          <Outlet />
        ) : (
          <div
            className={
              "bg-white h-full w-full rounded-3xl py-5 flex justify-center items-center text-gray-500"
            }
          >
            <span>Select a conversation from the list on the left.</span>
          </div>
        )}
      </div>
    </div>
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

  const Name = (() => {
    return !isUser
      ? `${activity.customer.name.first || ""} ${activity.customer.name.last || ""}`
      : activity?.vendor?.name;
  })();
  //  name
  return (
    <div
      onClick={onClick}
      className={`flex items-start gap-3 py-3 cursor-pointer px-3 w-full hover:bg-ash-100 rounded-lg ${isActive ? "bg-ash-100 " : ""}`}
    >
      <div>
        <UserIconPlaceholder />
      </div>
      <div className={"flex justify-between gap-2 w-full "}>
        <div className={"flex flex-col gap-1 w-full"}>
          <span>{Name}</span>
          <span className={"text-xs text-ash-500 "}>
            {details?.lastMessage}
          </span>
        </div>
        <div className={"flex flex-col  text-xs w-[100px]"}>
          <span className={"text-ash-500"}>
            {moment(details?.lastMessageAt)?.format("DD MMM yyyy")}
          </span>
          <span className={"text-red-400"}>
            {details?.activity?.activityID}
          </span>
        </div>
      </div>
    </div>
  );
};

export default SupportPage;
