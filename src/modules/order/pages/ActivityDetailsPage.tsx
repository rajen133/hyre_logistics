import React, { useContext, useEffect, useMemo } from "react";
import { EmptyMessageComponent, MyButton, PageTemplate } from "components";
import { ActivityContext } from "../context";
import { OrderContext } from "context";
import { AppIconType, PackageStatusEnum, ParamsNames, QueryNames, UserType } from "interfaces";
import { useNavigate, useOutletContext, useParams, useSearchParams } from "react-router-dom";
import { useAuthorization, useQueryParams, useScreenSize } from "hooks";
import {
  ApplyCouponForm,
  BillingDetailsComponent,
  RatingComponent,
  TimelineComponent,
} from "../components";
import { PageLinks } from "constant";
import { Skeleton } from "antd";
import VendorAndTripDetails from "../components/VendorAndTripDetailsComponent";
import { getEditableFields } from "../helpers";
import ManagePackagesCard from "./activityDetails/ManagePackagesCard";
import OrderActionsCard from "./activityDetails/OrderActionsCard";
import PackageDetailsCard from "./activityDetails/PackageDetailsCard";
import ReportsCards from "./activityDetails/ReportsCards";
import { getIconsHandler } from "utils";

type PaneToggleContext = {
  showPaneToggle: boolean;
  isListPaneCollapsed: boolean;
  toggleListPane: () => void;
};

type DetailCardBreakpoint = "md" | "lg";

function ActivityDetailsPage() {
  const params = useParams<ParamsNames>();
  const [query] = useSearchParams();
  const ID = params?.ID || query?.get(QueryNames.ID);
  const { currentRole, isUser } = useAuthorization();
  const navigate = useNavigate();
  const paneToggle = useOutletContext<PaneToggleContext | undefined>();
  const RightArrowIcon = getIconsHandler(AppIconType.RIGHT_ARROW);

  const {
    getDetailsHandler: getActivityDetailsHandler,
    isDetailsLoading: isActivityDetailsLoading,
    details: activityDetails,
  } = useContext(ActivityContext);
  const {
    getDetailsHandler: getOrderDetailsHandler,
    isDetailsLoading: isOrderDetailsLoading,
    details: orderDetails,
  } = useContext(OrderContext);
  const idOf = currentRole === UserType.USER ? "activity" : "order";

  const details = (() => {
    if (currentRole === UserType.USER) {
      return activityDetails?.courier?.order;
    }
    return orderDetails;
  })();
  const { isSmScreen } = useScreenSize();
  const getDetailsHandler = (id: string) => {
    if (currentRole === UserType.USER) {
      return getActivityDetailsHandler(id);
    }
    return getOrderDetailsHandler(id);
  };
  const { goToSupportDetails } = useQueryParams();
  const activityListReturnLink = useMemo(() => {
    const next = new URLSearchParams(query);

    if (ID) {
      next.set(QueryNames.ID, ID);
    }

    const search = next.toString();
    return `${PageLinks.activity.list}${search ? `?${search}` : ""}`;
  }, [ID, query]);

  const { showVerifiedPackage, canEditOrdersByVendor } = getEditableFields(details?.status);

  useEffect(() => {
    (async () => {
      if (!ID) return;
      await getDetailsHandler(ID);
    })();
  }, [ID]);

  const isDetailsLoading = isOrderDetailsLoading || isActivityDetailsLoading;
  const detailCardBreakpoint: DetailCardBreakpoint =
    paneToggle?.showPaneToggle && !paneToggle.isListPaneCollapsed ? "lg" : "md";

  return (
    <PageTemplate
      transparentPage
      backLink={isSmScreen ? activityListReturnLink : undefined}
      title={
        <div className={"flex items-center gap-2"}>
          {paneToggle?.showPaneToggle && (
            <button
              type={"button"}
              onClick={paneToggle.toggleListPane}
              className={
                "rounded-full border border-primary/30 bg-white p-1.5 text-black shadow-sm ring-1 ring-ash-200 transition hover:border-primary/50 hover:bg-ash-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35"
              }
              title={paneToggle.isListPaneCollapsed ? "Expand list pane" : "Collapse list pane"}
            >
              <RightArrowIcon
                className={`text-sm transition-transform ${
                  paneToggle.isListPaneCollapsed ? "" : "rotate-180"
                }`}
              />
            </button>
          )}
          <span className={"font-bold text-xl"}>Shipping Order</span>
          {!isUser && (
            <div
              className={`${
                details?.isFIT ? "bg-gray-300" : "bg-black"
              }  text-white text-center text-sm  p-1 px-2`}
            >
              {details?.isFIT ? "Manual" : "Hyre"}
            </div>
          )}
        </div>
      }
      inlineRightChildren={
        <MyButton
          iconType={AppIconType.SUPPORT}
          size={"large"}
          className={"rounded-full text-xl"}
          variant={"filled"}
          color={"default"}
          onClick={() => {
            goToSupportDetails({
              activity: idOf === "activity" ? ID : "",
              order: idOf === "order" ? ID : "",
            });
          }}
        />
      }
    >
      <div className={"flex w-full flex-col sm:h-full sm:min-h-0 sm:overflow-hidden"}>
        {isDetailsLoading ? (
          <Skeleton active round paragraph className={"mt-4"} />
        ) : !details ? (
          <EmptyMessageComponent message={"Either Invalid Order or no longer available."} />
        ) : (
          <div
            className={
              "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(320px,500px)] sm:h-full sm:min-h-0 sm:overflow-hidden"
            }
          >
            <div
              className={
                "flex min-w-0 flex-col gap-4 sm:h-full sm:min-h-0 sm:overflow-y-auto hide-scrollbar"
              }
            >
              {showVerifiedPackage && <PackageDetailsCard details={details} id={ID} />}
              <RatingComponent details={details} />
              <VendorAndTripDetails details={details} detailCardBreakpoint={detailCardBreakpoint} />
            </div>
            <div
              className={
                "flex w-full min-w-0 max-w-none flex-col gap-4 sm:h-full sm:min-h-0 sm:overflow-y-auto lg:max-w-[500px] lg:justify-self-end hide-scrollbar"
              }
            >
              {!isUser && canEditOrdersByVendor && (
                <ManagePackagesCard
                  onEdit={() => {
                    const next = new URLSearchParams();
                    next.set(QueryNames.RETURN_URL, activityListReturnLink);

                    navigate({
                      pathname: PageLinks.order.editFIT(details?._id),
                      search: next.toString(),
                    });
                  }}
                />
              )}
              {!isUser && isOngoingActivity(details.status) && <ReportsCards details={details} />}
              {!isUser && (
                <OrderActionsCard
                  details={details}
                  getDetailsHandler={() => getDetailsHandler(ID)}
                />
              )}
              <BillingDetailsComponent id={ID} details={details} />
              <ApplyCouponForm activityId={ID} details={details} />
              <TimelineComponent
                details={details}
                getDetailsHandler={() => getDetailsHandler(ID)}
              />
            </div>
          </div>
        )}
      </div>
    </PageTemplate>
  );
}

export const isOngoingActivity = (status?: PackageStatusEnum) => {
  return ![
    PackageStatusEnum.SHIPMENT_QUERY,
    PackageStatusEnum.SHIPMENT_ORDERED,
    PackageStatusEnum.SHIPMENT_ACCEPTED_HYRE,
    PackageStatusEnum.REJECTED_HYRE,
    PackageStatusEnum.REJECTED_VENDOR,
    PackageStatusEnum.CANCELLED,
  ].includes(status as PackageStatusEnum);
};
export default ActivityDetailsPage;
