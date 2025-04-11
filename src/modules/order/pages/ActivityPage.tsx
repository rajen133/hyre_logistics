import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  EmptyMessageComponent,
  LoadingAnimation,
  MyButton,
  MySegmented,
  PageTemplate,
  UserProfileCard,
} from "components";
import { PageLinks } from "constant";
import { ActivityContext, OrderContext } from "../context";
import {
  AppIconType,
  IOrder,
  PackageStatusEnum,
  QueryNames,
  SupportChatStatusEnum,
  UserType,
} from "interfaces";
import {
  capitalizeFirstLetter,
  getIconsHandler,
  getPackageStatusColor,
} from "utils";
import { Outlet, useSearchParams } from "react-router-dom";
import { useAuthorization, useQueryParams } from "hooks";

enum ActivityType {
  PENDING = "PENDING",
  ON_GOING = "ONGOING",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
}

function ActivityPage() {
  const [activeTab, setActiveTab] = useState<ActivityType>(
    ActivityType.PENDING,
  );
  const { currentRole } = useAuthorization();
  const [query] = useSearchParams();
  const selectedId = query.get(QueryNames.ID); // can be activity id or package id
  const {
    getListHandler: getActivityHandler,
    lists: activityList,
    isLoading: isActivityLoading,
  } = useContext(ActivityContext);
  const {
    getListHandler: getPackageHandler,
    isLoading: isPackageLoading,
    lists: packageList,
  } = useContext(OrderContext);
  const { goToActivityDetails } = useQueryParams();

  // Memoized values
  const isAdmin = useMemo(() => currentRole === UserType.HYRE, [currentRole]);
  const isUser = useMemo(() => currentRole === UserType.USER, [currentRole]);
  const pageType = useMemo(() => (isUser ? "activity" : "package"), [isUser]);

  const orderLists = (() => {
    if (currentRole === UserType.USER) {
      return activityList?.docs?.map((e) => e?.courier?.order);
    } else {
      return packageList?.docs?.map((e) => e);
    }
  })();
  // Fetch data handler
  const getListHandler = useCallback(async () => {
    try {
      if (isUser) {
        await getActivityHandler({ category: activeTab });
      } else {
        await getPackageHandler({ category: activeTab });
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }, [activeTab, isUser, getActivityHandler, getPackageHandler]);

  useEffect(() => {
    (async () => {
      await getListHandler();
    })();
  }, [activeTab]);

  const isLoading = isActivityLoading || isPackageLoading;
  return (
    <div
      className={
        "grid sm:grid-cols-[400px_auto] grid-cols-1 h-full overflow-y-scroll gap-5"
      }
    >
      <div className={"flex flex-col gap-5"}>
        <div>
          <span className={"font-bold text-xl"}>
            {isUser ? "Activity" : "Orders"}
          </span>
        </div>
        <div className={"flex flex-col gap-2"}>
          <div className={"flex justify-center"}>
            <MySegmented
              activeTab={activeTab}
              setActiveTab={(value: any) => setActiveTab(value)}
              tabs={[
                {
                  key: "",
                  label: "All",
                },
                {
                  key: ActivityType.PENDING,
                  label: "Pending",
                },
                {
                  key: ActivityType.ON_GOING,
                  label: "On going",
                },
                {
                  key: ActivityType.COMPLETED,
                  label: "Completed",
                },
                {
                  key: ActivityType.CANCELLED,
                  label: "Cancelled",
                },
              ]}
            />
          </div>

          <div className={"flex flex-col h-full"}>
            {orderLists?.map((order, key) => {
              const id =
                pageType == "activity"
                  ? activityList?.docs?.[key]?._id
                  : order?._id;
              const isActive = id === selectedId;
              return (
                <ActivityCard
                  isActive={isActive}
                  details={order}
                  onClick={() => goToActivityDetails(id)}
                  key={key}
                />
              );
            })}
          </div>
        </div>
      </div>
      <div className={"sm:block hidden h-full overflow-y-scroll"}>
        {selectedId ? (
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
  return (
    <PageTemplate
      backLink={PageLinks.dashboard.list}
      title={isUser ? "Activity" : "Orders"}
    >
      <div className={"flex flex-col gap-2 h-full overflow-y-scroll"}>
        <div className={"flex items-center justify-center"}>
          <MySegmented
            activeTab={activeTab}
            setActiveTab={(value: any) => setActiveTab(value)}
            tabs={[
              {
                key: ActivityType.PENDING,
                label: "Pending",
              },
              {
                key: ActivityType.ON_GOING,
                label: "On going",
              },
              {
                key: ActivityType.COMPLETED,
                label: "Completed",
              },
              {
                key: ActivityType.CANCELLED,
                label: "Cancelled",
              },
            ]}
          />
        </div>
        {isLoading && orderLists?.length < 1 ? (
          <div className={"flex items-center justify-center h-full"}>
            <LoadingAnimation />
          </div>
        ) : orderLists?.length < 1 ? (
          <EmptyMessageComponent
            navigateTo={PageLinks.shipmentRequest.create}
          />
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
              {orderLists?.map((order, key) => {
                const id =
                  pageType == "activity"
                    ? activityList?.docs?.[key]?._id
                    : order?._id;
                const isActive = id === selectedId;
                return (
                  <ActivityCard
                    isActive={isActive}
                    details={order}
                    onClick={() => goToActivityDetails(id)}
                    key={key}
                  />
                );
              })}
            </div>
            {selectedId && (
              <div className={"h-full overflow-y-scroll sm:block hidden"}>
                <Outlet />
              </div>
            )}
          </div>
        )}
      </div>
    </PageTemplate>
  );
}

const ActivityCard = ({
  details,
  onClick,
  isActive,
}: {
  details: IOrder;
  onClick: () => any;
  isActive?: boolean;
}) => {
  const TransferIcon = getIconsHandler(AppIconType.TRANSFER);
  const { currentRole } = useAuthorization();
  const isVendor = currentRole === UserType.INTERNATIONAL_CARGO_VENDOR;
  const statusLabel =
    isVendor && details?.status === PackageStatusEnum.SHIPMENT_ORDERED
      ? "Order request"
      : capitalizeFirstLetter(details?.status);
  const statusColor = getPackageStatusColor(details?.status);
  return (
    <div
      onClick={onClick}
      className={`flex flex-col gap-2 py-3 cursor-pointer px-3 w-full hover:bg-ash-100 rounded-lg ${isActive ? "bg-ash-100 " : ""}`}
    >
      <div className={"flex items-start justify-between"}>
        <UserProfileCard
          textClassName={"text-sm"}
          title={details?.vendor?.legalName}
          name={details?.customer?.name}
        />
        <div className={"flex flex-col gap-1"}>
          <span
            style={{
              color: statusColor,
            }}
            className={"text-xs "}
          >
            {statusLabel}
          </span>
          <MyButton
            className={"text-xs text-ash-500"}
            size={"small"}
            variant={"dashed"}
            name={details?.wayBillNumber}
          />
        </div>
      </div>
      {/*src-dest country*/}
      <div className={"grid grid-cols-[1fr_20px_1fr] gap-5"}>
        <div className={"flex flex-col"}>
          <span className={"text-black text-xs"}>{details.sourceCountry}</span>
        </div>
        <div>
          <TransferIcon className={"text-sm text-black"} />
        </div>
        <div className={"flex flex-col text-right"}>
          <span className={"text-black text-xs"}>
            {details?.destinationCountry}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ActivityPage;
