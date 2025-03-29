import React, { useContext, useEffect } from "react";
import {
  EmptyMessageComponent,
  LoadingAnimation,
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

function NotificationPage() {
  const { isLoading, lists, getListHandler } = useContext(NotificationContext);
  useEffect(() => {
    (async () => {
      await getListHandler();
    })();
  }, []);
  return (
    <PageTemplate backLink={PageLinks.dashboard.list} title={"Notification"}>
      <>
        {isLoading ? (
          <div className={"flex items-center justify-center h-full"}>
            <LoadingAnimation />
          </div>
        ) : lists?.docs?.length < 1 ? (
          <EmptyMessageComponent message={"No notifications"} />
        ) : (
          lists?.docs?.map((e) => {
            return <NotificationCard key={e?._id} details={e} />;
          })
        )}
      </>
    </PageTemplate>
  );
}

const NotificationCard = ({ details }: { details: INotification }) => {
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
  return (
    <div
      className={`flex items-start gap-3 p-4  border-b ${details.hasRead ? "bg-white" : "bg-white"}`}
    >
      <div className="flex-shrink-0">
        <div className="w-10 h-10 flex items-center justify-center bg-black text-white rounded-full">
          {details?.category === NotificationCategoryEnum.SYSTEM ? (
            <img
              src={Logo}
              alt={"logo"}
              className={"w-full h-full rounded-full "}
            />
          ) : (
            <Icon />
          )}
        </div>
      </div>
      <div className="flex-1">
        <h4 className="font-medium text-gray-800">{details.title}</h4>
        <p className="text-sm text-gray-600">{details.body}</p>
        <span className="text-xs text-gray-400">
          {moment(details.createdAt).fromNow()}
        </span>
      </div>
    </div>
  );
};
export default NotificationPage;
