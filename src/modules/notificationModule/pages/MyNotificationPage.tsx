import React, { useContext, useEffect, useState } from "react";

import { PageTemplate } from "templates";
import { TableComponent } from "components";
import { NotificationInterface } from "interfaces";

import { MyNotificationContext } from "context";
import { MyNotificationTableColumns } from "../components";
import { MyNotificationDetailsModal } from "contents";

function MyNotificationPage() {
  const [activeNotification, setActiveNotification] =
    useState<NotificationInterface>(null);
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
        onRowClickHandler={(e, data) => toggleActiveNotificationHandler(data)}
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
