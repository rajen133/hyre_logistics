import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { Input } from "antd";
import {
  EmptyMessageComponent,
  MyButton,
  MySegmented,
  PageTemplate,
  UserProfileCard,
  InfiniteScroll,
  FilterComponent,
} from "components";
import { ActivityContext } from "../context";
import { IOrder, IPaginateData, PackageStatusEnum, QueryNames, UserType } from "interfaces";
import { capitalizeFirstLetter, getPackageStatusColor } from "utils";
import { Outlet, useNavigate, useSearchParams } from "react-router-dom";
import { useAuthorization, useQueryParams, useScreenSize } from "hooks";
import { Skeleton, Timeline, Tooltip } from "antd";
import moment from "moment";
import { OrderContext } from "context";
import { PAGE_SIZE, PageLinks } from "constant";

enum ActivityType {
  ALL = "",
  PENDING = "PENDING",
  ON_GOING = "ONGOING",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
}
enum OrderType {
  ALL = "",
  HYRE = "HYRE",
  FIT = "FIT",
}

const ORDER_TYPE_QUERY_KEY = "orderType";

const ORDER_TYPE_TABS = [
  { key: OrderType.ALL, label: "All" },
  { key: OrderType.HYRE, label: "Hyre" },
  { key: OrderType.FIT, label: "FIT" },
];

const STATUS_TABS = [
  { key: ActivityType.ALL, label: "All" },
  { key: ActivityType.PENDING, label: "Pending" },
  { key: ActivityType.ON_GOING, label: "On going" },
  { key: ActivityType.COMPLETED, label: "Completed" },
  { key: ActivityType.CANCELLED, label: "Cancelled" },
];

const normalizeActivityType = (value?: string | null): ActivityType => {
  if (Object.values(ActivityType).includes(value as ActivityType)) {
    return value as ActivityType;
  }

  return ActivityType.PENDING;
};

const normalizeOrderType = (value?: string | null): OrderType => {
  if (Object.values(OrderType).includes(value as OrderType)) {
    return value as OrderType;
  }

  return OrderType.HYRE;
};

const getPositiveQueryNumber = (value?: string | null, fallback = 1) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

function ActivityPage() {
  const { status, from, to, getActivityPageLink } = useQueryParams();
  const [isListPaneCollapsed, setIsListPaneCollapsed] = useState(false);
  const { currentRole } = useAuthorization();
  const [query] = useSearchParams();
  const selectedId = query.get(QueryNames.ID); // can be activity id or package id
  const searchQuery = query.get(QueryNames.SEARCH) || "";
  const activeTab = normalizeActivityType(query.get(QueryNames.TAB));
  const activeOrderType = normalizeOrderType(query.get(ORDER_TYPE_QUERY_KEY));
  const requestedPage = getPositiveQueryNumber(query.get(QueryNames.PAGE), 1);
  const requestedPageSize = getPositiveQueryNumber(query.get(QueryNames.PAGE_SIZE), PAGE_SIZE);
  const { isSmScreen } = useScreenSize();
  const {
    getListHandler: getActivityHandler,
    lists: activityList,
    isLoading: isActivityLoading,
    currentPage: activityCurrentPage,
  } = useContext(ActivityContext);
  const {
    getListHandler: getPackageHandler,
    isLoading: isPackageLoading,
    lists: packageList,
    currentPage: orderCurrentPage,
  } = useContext(OrderContext);
  const navigate = useNavigate();
  const isUser = currentRole === UserType.USER;
  const effectiveActiveTab = status ? ActivityType.ALL : activeTab;
  const currentPage = isUser ? activityCurrentPage : orderCurrentPage;
  const [searchValue, setSearchValue] = useState(searchQuery);
  const pageType = isUser ? "activity" : "package";
  const activityListHandlerRef = useRef(getActivityHandler);
  const packageListHandlerRef = useRef(getPackageHandler);
  const lastFetchKeyRef = useRef<string | null>(null);
  const skipNextHydrationRef = useRef(false);
  const hydrationRunRef = useRef(0);
  const selectedCardRef = useRef<HTMLDivElement | null>(null);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isHydratingList, setIsHydratingList] = useState(false);

  useEffect(() => {
    setSearchValue(searchQuery);
  }, [searchQuery]);

  const updateActivityQuery = useCallback(
    (
      updater: (params: URLSearchParams) => void,
      options?: {
        pathname?: string;
        replace?: boolean;
      }
    ) => {
      const next = new URLSearchParams(query);
      updater(next);
      navigate(
        {
          pathname: options?.pathname,
          search: next.toString(),
        },
        { replace: options?.replace ?? true }
      );
    },
    [navigate, query]
  );

  useEffect(() => {
    activityListHandlerRef.current = getActivityHandler;
  }, [getActivityHandler]);

  useEffect(() => {
    packageListHandlerRef.current = getPackageHandler;
  }, [getPackageHandler]);

  const goToActivityDetails = useCallback(
    (id: string) => {
      const next = new URLSearchParams(query);
      next.set(QueryNames.ID, id);

      if (isSmScreen) {
        navigate({
          pathname: getActivityPageLink(id),
          search: next.toString(),
        });
        return;
      }

      navigate({ search: next.toString() });
    },
    [getActivityPageLink, isSmScreen, navigate, query]
  );

  const orderLists: IPaginateData<IOrder> = useMemo(() => {
    if (isUser) {
      return {
        ...activityList,
        docs: activityList?.docs?.map((e) => e?.courier?.order),
      };
    }

    return {
      ...packageList,
      docs: packageList?.docs,
    };
  }, [activityList, isUser, packageList]);

  const totalDocs = orderLists?.totalDocs ?? (orderLists as any)?.total;

  const fetchListHandler = useCallback(
    async ({
      page,
      savePrevState,
      search,
      pageSize,
    }: {
      page?: number;
      savePrevState?: boolean;
      search?: string;
      pageSize?: number;
    }) => {
      try {
        const fetchKey = JSON.stringify({
          isUser,
          page: page ?? 1,
          pageSize: pageSize ?? PAGE_SIZE,
          savePrevState: !!savePrevState,
          search: search || "",
          activeOrderType,
          effectiveActiveTab,
          from: from || "",
          to: to || "",
          status: status || "",
        });

        if (lastFetchKeyRef.current === fetchKey) {
          return;
        }
        lastFetchKeyRef.current = fetchKey;

        const baseQuery: any = {
          page,
          pageSize,
          savePrevState,
          resetOnLoad: !savePrevState,
          havePagination: true,
          ...(search ? { search } : {}),
          ...(activeOrderType !== OrderType.ALL
            ? { isFIT: activeOrderType === OrderType.FIT }
            : {}),
          ...(status ? { status } : {}),
        };

        if (isUser) {
          await activityListHandlerRef.current(baseQuery);
          return;
        }

        const packageQuery = {
          ...baseQuery,
          startDate: from,
          endDate: to,
          ...(effectiveActiveTab !== ActivityType.ALL ? { category: effectiveActiveTab } : {}),
        };

        await packageListHandlerRef.current(packageQuery);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    },
    [activeOrderType, effectiveActiveTab, from, isUser, status, to]
  );

  useEffect(() => {
    void (async () => {
      if (skipNextHydrationRef.current) {
        skipNextHydrationRef.current = false;
        return;
      }

      const hydrationRunId = hydrationRunRef.current + 1;
      hydrationRunRef.current = hydrationRunId;
      setIsHydratingList(true);
      lastFetchKeyRef.current = null;

      try {
        for (let page = 1; page <= requestedPage; page += 1) {
          await fetchListHandler({
            page,
            pageSize: requestedPageSize,
            savePrevState: page > 1,
            search: searchQuery,
          });
        }
      } finally {
        if (hydrationRunRef.current === hydrationRunId) {
          setIsHydratingList(false);
        }
      }
    })();
  }, [fetchListHandler, requestedPage, requestedPageSize, searchQuery]);
  useEffect(() => {
    if (!selectedId) {
      setIsListPaneCollapsed(false);
    }
  }, [selectedId]);

  useEffect(() => {
    if (isHydratingList || !selectedId || !selectedCardRef.current) return;

    selectedCardRef.current.scrollIntoView({
      block: "nearest",
      inline: "nearest",
    });
  }, [isHydratingList, orderLists?.docs, selectedId]);

  const toggleListPane = useCallback(() => {
    setIsListPaneCollapsed((prev) => !prev);
  }, []);
  const showPaneToggle = !isSmScreen && !!selectedId;

  const showTitleSkeleton = isHydratingList && typeof totalDocs !== "number";
  const titleBadge =
    typeof totalDocs === "number" ? (
      <Tooltip placement="top" title={`Total: ${totalDocs}`}>
        <span className="text-[16px] font-medium text-gray-600">({totalDocs})</span>
      </Tooltip>
    ) : showTitleSkeleton ? (
      <Skeleton.Button active size="small" shape="round" />
    ) : (
      <span className="text-[16px] font-medium text-gray-400">(-)</span>
    );
  const pageTitle = (
    <div className="flex items-center gap-2">
      <span>{isUser ? "Activity" : "Orders"}</span>
      {titleBadge}
    </div>
  );

  return (
    <div
      className={
        "grid sm:grid-cols-[auto_minmax(0,1fr)] grid-cols-1 h-full min-h-0 overflow-hidden gap-5"
      }
    >
      <div
        className={`min-w-0 overflow-hidden transition-[width,opacity,transform] duration-300 ease-in-out ${
          isListPaneCollapsed
            ? "sm:w-0 sm:opacity-0 sm:-translate-x-2 sm:pointer-events-none"
            : "sm:w-[400px] sm:opacity-100 sm:translate-x-0"
        }`}
      >
        <PageTemplate
          backLink={isSmScreen && PageLinks.dashboard.list}
          transparentPage
          titleRightChildren={
            !isUser && (
              <>
                <MySegmented
                  activeTab={activeOrderType}
                  setActiveTab={(value: any) => {
                    updateActivityQuery((next) => {
                      next.set(ORDER_TYPE_QUERY_KEY, value);
                      next.set(QueryNames.PAGE, "1");
                      next.set(QueryNames.PAGE_SIZE, `${requestedPageSize}`);
                    });
                  }}
                  tabs={ORDER_TYPE_TABS}
                />
                <FilterComponent
                  fields={{
                    dateRange: true,
                    orderStatus: true,
                  }}
                  hideDatePills
                />
              </>
            )
          }
          title={pageTitle}
        >
          <div className={"flex flex-col gap-2 h-full min-h-0 overflow-hidden"}>
            {!isUser && (
              <div className={"flex flex-col justify-center"}>
                <div>
                  <MySegmented
                    activeTab={effectiveActiveTab}
                    setActiveTab={(value: any) => {
                      updateActivityQuery((next) => {
                        next.set(QueryNames.TAB, value);
                        next.set(QueryNames.PAGE, "1");
                        next.set(QueryNames.PAGE_SIZE, `${requestedPageSize}`);
                      });
                    }}
                    tabs={STATUS_TABS}
                  />
                </div>
                <div className="mt-3">
                  <Input.Search
                    value={searchValue}
                    allowClear
                    placeholder="Search by waybill number, sender & consignee"
                    onChange={(e) => {
                      const value = e.target.value;
                      setSearchValue(value);
                      if (!value) {
                        updateActivityQuery((next) => {
                          next.delete(QueryNames.SEARCH);
                          next.set(QueryNames.PAGE, "1");
                          next.set(QueryNames.PAGE_SIZE, `${requestedPageSize}`);
                        });
                      }
                    }}
                    onSearch={async (value) => {
                      updateActivityQuery((next) => {
                        if (value) {
                          next.set(QueryNames.SEARCH, value);
                        } else {
                          next.delete(QueryNames.SEARCH);
                        }
                        next.set(QueryNames.PAGE, "1");
                        next.set(QueryNames.PAGE_SIZE, `${requestedPageSize}`);
                      });
                    }}
                  />
                </div>
              </div>
            )}
            <div
              id="scrollableDiv"
              className={"flex flex-col h-full min-h-0 overflow-y-auto hide-scrollbar"}
            >
              <InfiniteScroll
                totalDocs={orderLists?.totalDocs || 0}
                totalLength={orderLists?.docs?.length || 0}
                isLoading={isLoadingMore}
                fetchHandler={async () => {
                  const nextPage = currentPage + 1;
                  setIsLoadingMore(true);

                  try {
                    await fetchListHandler({
                      page: nextPage,
                      pageSize: requestedPageSize,
                      savePrevState: true,
                      search: searchQuery,
                    });
                    skipNextHydrationRef.current = true;
                    updateActivityQuery((next) => {
                      next.set(QueryNames.PAGE, `${nextPage}`);
                      next.set(QueryNames.PAGE_SIZE, `${requestedPageSize}`);
                    });
                  } finally {
                    setIsLoadingMore(false);
                  }
                }}
              >
                {isHydratingList ? (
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
                ) : orderLists?.docs?.length < 1 ? (
                  <div>
                    <EmptyMessageComponent />
                  </div>
                ) : (
                  orderLists?.docs?.map((order, key) => {
                    const id = pageType == "activity" ? activityList?.docs?.[key]?._id : order?._id;
                    const isActive = id === selectedId;
                    return (
                      <ActivityCard
                        isActive={isActive}
                        details={order}
                        onClick={() => goToActivityDetails(id)}
                        key={key}
                        cardRef={isActive ? selectedCardRef : undefined}
                      />
                    );
                  })
                )}
              </InfiniteScroll>
            </div>
          </div>
        </PageTemplate>
      </div>
      <div
        className={
          "sm:block hidden h-full min-h-0 overflow-y-auto hide-scrollbar transition-[opacity,transform] duration-300 ease-in-out"
        }
      >
        {selectedId ? (
          <Outlet
            context={{
              showPaneToggle,
              isListPaneCollapsed,
              toggleListPane,
            }}
          />
        ) : (
          <div
            className={
              " h-full w-full rounded-3xl py-5 flex justify-center items-center text-gray-500"
            }
          >
            {orderLists?.docs?.length > 0 && (
              <span>Select a activity from the list on the left.</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

const ActivityCard = ({
  details,
  onClick,
  isActive,
  cardRef,
}: {
  details: IOrder;
  onClick: () => any;
  isActive?: boolean;
  cardRef?: React.RefObject<HTMLDivElement | null>;
}) => {
  const { currentRole } = useAuthorization();
  const isVendor = currentRole === UserType.INTERNATIONAL_CARGO_VENDOR;
  const isUser = currentRole === UserType.USER;
  const statusLabel =
    isVendor && details?.status === PackageStatusEnum.SHIPMENT_ORDERED
      ? "Order request"
      : capitalizeFirstLetter(details?.status);
  const statusColor = getPackageStatusColor(details?.status);
  const isCancelled = details?.status === PackageStatusEnum.CANCELLED;
  return (
    <div
      ref={cardRef}
      onClick={onClick}
      className={`flex flex-col py-3 cursor-pointer sm:px-3 px-0 w-full hover:bg-ash-100 rounded-lg ${
        isActive ? "bg-ash-100 " : ""
      }`}
    >
      <div className={"flex items-start mb-1 justify-between"}>
        <div className={"flex items-center gap-2"}>
          <MyButton
            // onClick={() => {
            //   navigator.clipboard.writeText(details?.wayBillNumber);
            //   setSuccess("Copied");
            // }}
            name={details?.wayBillNumber}
            size={"small"}
            variant={"outlined"}
          />
        </div>
        <div className={"flex items-center gap-2"}>
          <div className={"flex items-end flex-col"}>
            <span
              style={isCancelled ? undefined : { color: statusColor }}
              className={`text-xs ${
                isCancelled
                  ? "bg-red-100 text-red-700 border border-red-200 px-1.5 py-[1px] rounded-full font-medium"
                  : ""
              }`}
            >
              {statusLabel}
            </span>
            <span className={"text-xs font-medium"}>
              {moment(details?.bookedDate).format("DD MMM, YYYY")}
            </span>
          </div>
          {!isUser && (
            <div
              className={`${
                details?.isFIT ? "bg-gray-400" : "bg-black"
              }  text-white text-center text-xs  p-1 px-2`}
            >
              {details?.isFIT ? "FIT" : "HYRE"}
            </div>
          )}
        </div>
      </div>
      <UserProfileCard
        hideProfile={isUser}
        profile={details?.customer?.displayPicture}
        title={isUser ? details?.deliveryType?.name : details?.vendor?.legalName}
        name={{
          first: isUser
            ? details?.vendor?.legalName
            : details?.customer?.name?.first || details?.shipper?.name,
          last: isUser ? "" : details?.customer?.name?.last || "",
        }}
      />
      {/*src-dest country*/}
      <div className={"flex items-start w-full mt-2 ml-1  whitespace-nowrap h-[30px]"}>
        <Timeline
          mode={"right"}
          items={[
            {
              label: capitalizeFirstLetter(details.sourceCountry),
            },
            {
              label: capitalizeFirstLetter(details.destinationCountry),
              color: "red",
            },
          ]}
        />
      </div>
    </div>
  );
};

export default ActivityPage;
