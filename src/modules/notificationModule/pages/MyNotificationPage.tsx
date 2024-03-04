import React, { useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { PageTemplate } from "templates";
import { TableComponent } from "components";

import { NotificationContext } from "../context";
import { MyNotificationTableColumns } from "../components";

function MyNotificationPage() {
  const { myNotifications, isMyNotificationLoading, getMyNotificationHandler } =
    useContext(NotificationContext);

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
        loading={{
          isLoading: isMyNotificationLoading,
        }}
        column={NotificationColumns}
        dataSource={myNotifications}
      />
    </PageTemplate>
  );
}

export default MyNotificationPage;
