import React, { useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { PageTemplate } from "templates";
import { AuthWrapper, MyButton, TableComponent } from "components";
import { BusinessPermissionEnum, IconTypeEnum } from "interfaces";
import { PageLinks } from "routes";

import { NotificationContext } from "../context";
import { NotificationTableColumns } from "../components";

function NotificationPage() {
  const navigate = useNavigate();
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(NotificationContext);

  useEffect(() => {
    getListsHandler();
  }, []);
  const NotificationColumns = NotificationTableColumns({});

  return (
    <PageTemplate
      title={"Notification"}
      breadcrumb={[
        {
          name: "Notification",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={"flex items-center justify-end"}>
          <AuthWrapper
            hideChild={true}
            business_permission={BusinessPermissionEnum.NOTIFICATION_CREATE}
          >
            <MyButton
              iconType={IconTypeEnum.ADD}
              size={"sm"}
              colorType={"dark_blue"}
              name={"Send Notification"}
              onClick={() => navigate(PageLinks.notification.create)}
            />
          </AuthWrapper>
        </div>
        <TableComponent
          loading={{
            isLoading: isLoading,
          }}
          column={NotificationColumns}
          dataSource={lists}
        />
      </div>
    </PageTemplate>
  );
}

export default NotificationPage;
