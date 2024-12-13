import React, { useContext, useEffect, useState } from "react";
import { getIconHelper } from "utils";
import { MyNotificationContext } from "context";
import {
  IconTypeEnum,
  NotificationCategoryEnum,
  NotificationInterface,
  RoleTypeEnum,
} from "interfaces";
import Popup from "reactjs-popup";
import { useAuthorizationHook, useDateHook } from "hooks";
import { MyButton } from "components";
import { useNavigate } from "react-router-dom";
import { PageLinks } from "routes";
import { MyNotificationDetailsModal } from "contents";

function MyNotificationModal() {
  const {
    myNotifications,
    isMyNotificationLoading,
    isFetchedAlready,
    seenNotificationHandler,
    getMyNotificationHandler,
  } = useContext(MyNotificationContext);
  const { checkRoleType } = useAuthorizationHook();
  const isSuperAdmin = checkRoleType(RoleTypeEnum.SUPER_ADMIN);
  useEffect(() => {
    if (!isFetchedAlready && !isSuperAdmin) {
      getMyNotificationHandler();
    }
  }, [isFetchedAlready, isSuperAdmin]);

  const NotificationIcon = getIconHelper(IconTypeEnum.NOTIFICATION);
  const { systemFormatDate } = useDateHook();
  const navigate = useNavigate();
  const [activeNotification, setActiveNotification] = useState(null);
  const toggleActiveNotificationHandler = (value?: NotificationInterface) => {
    if (!value) {
      setActiveNotification(null);
      return;
    }
    if (!value?.status) {
      seenNotificationHandler(value?.notification_id);
    }
    if (value?.category === NotificationCategoryEnum.ASSIGNMENT) {
      navigate(PageLinks.assignments.myWork(value?.url));
      return;
    }
    if (value?.category === NotificationCategoryEnum.FORUM) {
      navigate(PageLinks.forum.details(value?.url));
      return;
    }
    if (value?.category === NotificationCategoryEnum.NOTE) {
      navigate(PageLinks.notes.details(value?.url));
      return;
    }
    setActiveNotification(value);
  };
  const haveUnReadNotifications = (() => {
    return myNotifications?.filter((e) => !e?.status)?.length;
  })();

  return (
    <>
      <Popup
        position="bottom center"
        closeOnDocumentClick
        arrow={false}
        contentStyle={{
          width: "350px",
          border: "none",
          boxShadow: "none",
          backgroundColor: "transparent",
        }}
        trigger={
          <button
            className="button relative hover:bg-white p-2 rounded-full"
            data-testid="more-options-button"
          >
            {haveUnReadNotifications ? (
              <div
                className={
                  "absolute top-2 right-1 bg-red-500 w-2 h-2 rounded-full"
                }
              ></div>
            ) : (
              <></>
            )}

            <NotificationIcon className={"text-[25px]"} />
          </button>
        }
      >
        <div className={"flex flex-col gap-2 bg-white shadow-md rounded-md"}>
          <div className={"flex items-center justify-between px-4 mt-4"}>
            <span className={"font-displayBold text-[18px] "}>
              Notifications
            </span>
            <div>
              {myNotifications?.length > 0 && (
                <MyButton
                  name={"View All"}
                  colorType={"white"}
                  size={"sm"}
                  onClick={() =>
                    navigate(PageLinks.notification.myNotification)
                  }
                />
              )}
            </div>
          </div>
          {isMyNotificationLoading && (
            <div className={"text-gray-500 text-center text-[14px]"}>
              Loading...
            </div>
          )}
          {!isMyNotificationLoading && myNotifications?.length < 1 && (
            <div className={"text-gray-500 text-center text-[14px] mt-10"}>
              No notifications
            </div>
          )}
          <div className={"h-[300px] overflow-y-scroll"}>
            {myNotifications?.map((e, key) => {
              const isUnread = !e?.status;
              return (
                <div
                  onClick={() => toggleActiveNotificationHandler(e)}
                  key={key}
                  className={`flex flex-col border-b-[1px] cursor-pointer px-4 pt-1 ${
                    isUnread ? "bg-blue-50" : "hover:bg-gray-50"
                  } `}
                >
                  <span className={"text-[10px] text-gray-500"}>
                    {systemFormatDate(e?.date || new Date())}
                  </span>
                  <span className={" text-[14px]"}>{e?.title}</span>
                  <p className={"text-gray-500 text-[12px]"}>
                    {e?.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </Popup>
      {activeNotification && (
        <MyNotificationDetailsModal
          details={activeNotification}
          closeHandler={toggleActiveNotificationHandler}
        />
      )}
    </>
  );
}

export default MyNotificationModal;
