import React, { useContext, useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import { NotificationCategoryEnum, NotificationInterface } from "interfaces";
import { MyNotificationDetailsModal } from "contents";
import { MyNotificationContext } from "context";
import { TableComponent } from "components";
import { PageTemplate } from "templates";
import { PageLinks } from "routes";

import { MyNotificationTableColumns } from "../components";

function MyNotificationPage() {
  const [activeNotification, setActiveNotification] =
    useState<NotificationInterface>(null);
  const navigate = useNavigate();
  const {
    myNotifications,
    isMyNotificationLoading,
    getMyNotificationHandler,
    seenNotificationHandler,
  } = useContext(MyNotificationContext);

  const toggleActiveNotificationHandler = (value?: NotificationInterface) => {
    if (!value) {
      setActiveNotification(null);
      return;
    }
    if (!value?.status) {
      seenNotificationHandler(value?.notification_id);
    }
    setActiveNotification(value);
  };

  useEffect(() => {
    getMyNotificationHandler();
  }, []);
  const NotificationColumns = MyNotificationTableColumns({});

  return (
    <PageTemplate
      title={"My Notification"}
      breadcrumb={[
        {
          name: "Notification",
        },
      ]}
    >
      <TableComponent
        onRowClickHandler={(e, data: NotificationInterface) => {
          if (data?.category === NotificationCategoryEnum.ASSIGNMENT) {
            navigate(PageLinks.assignments.myWork(data?.url));
            return;
          }
          if (data?.category === NotificationCategoryEnum.FORUM) {
            navigate(PageLinks.forum.details(data?.url));
            return;
          }
          if (data?.category === NotificationCategoryEnum.NOTE) {
            // navigate(PageLinks.notes.details(value?.url));
            return;
          }
          toggleActiveNotificationHandler(data);
        }}
        loading={{
          isLoading: isMyNotificationLoading,
        }}
        column={NotificationColumns}
        dataSource={myNotifications}
      />
      {activeNotification && (
        <MyNotificationDetailsModal
          details={activeNotification}
          closeHandler={() => setActiveNotification(null)}
        />
      )}
    </PageTemplate>
  );
}

export default MyNotificationPage;
