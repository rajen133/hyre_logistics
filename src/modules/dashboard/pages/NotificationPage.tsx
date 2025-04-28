import React, { useContext, useEffect } from "react";
import {
  EmptyMessageComponent,
  FilterComponent,
  PageTemplate,
} from "components";
import moment from "moment";
import {
  AppIconType,
  INotification,
  NotificationCategoryEnum,
} from "interfaces";
import { NotificationContext } from "context";
import { getIconsHandler } from "utils";

import Logo from "assets/logo.jpg";
import { PageLinks } from "constant";
import { useQueryParams } from "hooks";
import { useNavigate } from "react-router-dom";
import { Skeleton } from "antd";

function NotificationPage() {
  const { isLoading, lists, getListHandler } = useContext(NotificationContext);
  const { from, to } = useQueryParams();

  useEffect(() => {
    (async () => {
      await getListHandler({
        startDate: from,
        endDate: to,
      });
    })();
  }, [from, to]);
  return (
    <PageTemplate backLink={PageLinks.dashboard.list} title={"Notification"}>
      <div className={"flex flex-col gap-2 w-full"}>
        <div className={"flex justify-end"}>
          <FilterComponent />
        </div>
        {isLoading ? (
          new Array(4).fill("").map((e, key) => {
            return <Skeleton key={key} avatar active />;
          })
        ) : lists?.docs?.length < 1 ? (
          <EmptyMessageComponent message={"No notifications"} />
        ) : (
          lists?.docs?.map((e) => {
            return <NotificationCard key={e?._id} details={e} />;
          })
        )}
      </div>
    </PageTemplate>
  );
}

const NotificationCard = ({ details }: { details: INotification }) => {
  const navigate = useNavigate();
  const Icon = (() => {
    switch (details?.category) {
      case NotificationCategoryEnum.COUPON:
        return getIconsHandler(AppIconType.COUPON);
      case NotificationCategoryEnum.ORDER:
        return getIconsHandler(AppIconType.PARCEL);
      case NotificationCategoryEnum.POINT_EARNED:
        return getIconsHandler(AppIconType.WALLET);
      case NotificationCategoryEnum.SYSTEM:
        return getIconsHandler(AppIconType.WALLET);
      case NotificationCategoryEnum.POINT_SPENT:
        return getIconsHandler(AppIconType.WALLET);
      case NotificationCategoryEnum.THREAD:
        return getIconsHandler(AppIconType.SUPPORT);
      case NotificationCategoryEnum.REFERRAL:
        return getIconsHandler(AppIconType.REFERRAL);
      default:
        return getIconsHandler(AppIconType.WALLET);
    }
  })();

  const { goToActivityDetails, goToSupportDetails, goToKYCDetails } =
    useQueryParams();

  const onRedirectHandler = () => {
    switch (details?.category) {
      case NotificationCategoryEnum.ORDER:
        return goToActivityDetails(details?.payload?.id);
      case NotificationCategoryEnum.THREAD:
        return goToSupportDetails({ thread: details?.payload?.id });
      case NotificationCategoryEnum.POINT_SPENT:
      case NotificationCategoryEnum.POINT_EARNED:
        return navigate(
          PageLinks.wallet.transactionDetails(details?.payload?.id),
        );
      case NotificationCategoryEnum.REFERRAL:
        return navigate(PageLinks.referral.list);
      default:
        return;
    }
  };

  const canRedirect = !!details?.payload?.id;

  return (
    <div
      onClick={canRedirect ? onRedirectHandler : undefined}
      className={`p-4 rounded-3xl ${canRedirect ? "hover:bg-gray-50 cursor-pointer" : ""}
      `}
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
          {details?.category === NotificationCategoryEnum.SYSTEM ? (
            <img
              src={Logo}
              alt={"logo"}
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            <Icon className="w-6 h-6 text-gray-600" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h4 className="font-semibold text-gray-800 text-sm line-clamp-2">
              {details.title}
            </h4>
            {!details.hasRead && (
              <span className="w-2 h-2 bg-blue-500 rounded-full mt-1" />
            )}
          </div>
          <p className="text-sm text-gray-600 mt-1 line-clamp-3">
            {details.body}
          </p>

          <div className="flex items-center justify-between mt-3">
            <span className="text-xs text-gray-400">
              {moment(details.createdAt).fromNow()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
export default NotificationPage;
