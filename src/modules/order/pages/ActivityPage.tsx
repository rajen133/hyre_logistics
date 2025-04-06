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
  MySegmented,
  PageTemplate,
} from "components";
import { PageLinks } from "constant";
import { ActivityContext, OrderContext } from "../context";
import {
  AppIconType,
  IOrder,
  PackageStatusEnum,
  QueryNames,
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
  return (
    <div
      onClick={onClick}
      className={`flex flex-col gap-2 text-sm cursor-pointer p-2 border-b ${isActive ? "bg-blue-500 text-white" : "bg-transparent"}`}
    >
      <div className={"flex items-center justify-between "}>
        <div className={"flex items-center gap-2"}>
          <span className={"text-sm"}>#{details?.wayBillNumber}</span>
        </div>
        <div
          style={{
            backgroundColor: getPackageStatusColor(details?.status),
          }}
          className={`text-white p-1 px-2  text-xs rounded-md`}
        >
          {statusLabel}
        </div>
      </div>
      {/*src-dest country*/}
      <div className={"flex items-center justify-between "}>
        <div className={"flex flex-col"}>
          <span className={" font-medium"}>{details.sourceCountry}</span>
          <span
            className={`text-xs ${isActive ? "text-white" : "text-gray-500"}`}
          >
            {details?.shipper?.name || "Unknown"}
          </span>
        </div>
        <div>
          <TransferIcon className={"text-[1.5rem]"} />
        </div>
        <div className={"flex flex-col"}>
          <span className={"font-medium"}>{details?.destinationCountry}</span>
          <span
            className={`text-xs ${isActive ? "text-white" : "text-gray-500"}`}
          >
            {details?.consignee?.name || "Unknown"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ActivityPage;
