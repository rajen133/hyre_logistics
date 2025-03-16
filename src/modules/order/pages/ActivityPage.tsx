import React, { useContext, useEffect, useState } from "react";
import { MyTab, PageTemplate } from "components";
import { PageLinks } from "constant";
import { ActivityContext, OrderContext } from "../context";
import { AppIconType, IOrder, ParamsNames, UserType } from "interfaces";
import { getIconsHandler } from "utils";
import { Outlet, useNavigate, useParams } from "react-router-dom";
import { useAuthorization } from "hooks";

enum ActivityType {
  PENDING = "PENDING",
  ON_PROCESS = "ON_PROCESS",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
}

function ActivityPage() {
  const [activeTab, setActiveTab] = useState<ActivityType>(
    ActivityType.PENDING,
  );
  const { currentRole } = useAuthorization();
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

  const isAdmin = currentRole === UserType.HYRE;
  const isUser = currentRole === UserType.USER;
  const [pageType, setPageType] = useState<"activity" | "package">(
    isUser ? "activity" : "package",
  );
  const getListHandler = () => {
    if (currentRole === UserType.USER) {
      return getActivityHandler({});
    } else {
      return getPackageHandler({});
    }
  };

  const orderLists = (() => {
    if (currentRole === UserType.USER) {
      return activityList?.docs?.map((e) => e?.courier?.order);
    } else {
      return packageList?.docs?.map((e) => e);
    }
  })();
  useEffect(() => {
    (async () => {
      await getListHandler();
    })();
  }, []);
  const navigate = useNavigate();
  const params = useParams<ParamsNames>();
  const selectedId = params?.ID;

  return (
    <PageTemplate title={isAdmin ? "Orders" : "Activity"}>
      <div className={"flex flex-col h-full overflow-y-scroll"}>
        <div className={"flex items-center justify-center"}>
          <MyTab
            activeTab={activeTab}
            setActiveTab={(value: any) => setActiveTab(value)}
            tabs={[
              {
                key: ActivityType.PENDING,
                label: "Pending",
              },
              {
                key: ActivityType.ON_PROCESS,
                label: "On process",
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
        <div
          className={
            "grid grid-cols-[300px_auto] h-[80vh] overflow-y-scroll gap-5"
          }
        >
          <div
            className={
              "flex flex-col bg-white h-full border-r border-l rounded-md overflow-y-scroll"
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
                  onClick={() => navigate(PageLinks.activity.details(id))}
                  key={key}
                />
              );
            })}
          </div>
          <div className={"h-full overflow-y-scroll"}>
            <Outlet />
          </div>
        </div>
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
  return (
    <div
      onClick={onClick}
      className={`flex flex-col gap-2 text-sm cursor-pointer p-2 border-b ${isActive ? "bg-blue-500 text-white" : "bg-white hover:bg-white"}`}
    >
      <div className={"flex items-center justify-between "}>
        <div className={"flex items-center gap-2"}>
          <span className={""}>#{details?.wayBillNumber}</span>
        </div>
      </div>
      {/*src-dest country*/}
      <div className={"flex items-center justify-between "}>
        <div className={"flex flex-col"}>
          <span className={""}>{details.sourceCountry}</span>
          <span className={"text-[0.8rem]"}>
            {details?.shipper?.name || "Unknown"}
          </span>
        </div>
        <div>
          <TransferIcon className={"text-[1.5rem]"} />
        </div>
        <div className={"flex flex-col"}>
          <span className={""}>{details?.destinationCountry}</span>
          <span className={"text-[0.7rem]"}>
            {details?.consignee?.name || "Unknown"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ActivityPage;
