import React, { useContext, useEffect, useState } from "react";

import { PageTemplate } from "templates";
import { TableComponent } from "components";
import { NotificationInterface } from "interfaces";

import { NotificationContext } from "../context";
import { MyNotificationTableColumns } from "../components";
import { NotificationModal } from "../modal";

function MyNotificationPage() {
  const [activeNotification, setActiveNotification] =
    useState<NotificationInterface>(null);
  const {
    myNotifications,
    isMyNotificationLoading,
    getMyNotificationHandler,
    seenNotificationHandler,
  } = useContext(NotificationContext);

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
        <NotificationModal
          details={activeNotification}
          closeHandler={() => setActiveNotification(null)}
        />
      )}
    </PageTemplate>
  );
}

export default MyNotificationPage;
