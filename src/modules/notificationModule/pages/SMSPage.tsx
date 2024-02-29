import React, { useContext, useEffect } from "react";

import { Outlet, useNavigate } from "react-router-dom";

import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { BusinessPermissionEnum, IconTypeEnum, RoleTypeEnum } from "interfaces";
import { AuthWrapper, MyButton, TableComponent } from "components";

import { SMSDataContext } from "../context";
import { SMSTableColumns } from "../components";

function SMSPage() {
  const navigate = useNavigate();
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(SMSDataContext);

  useEffect(() => {
    getListsHandler({});
  }, []);

  return (
    <PageTemplate
      title={"SMS"}
      breadcrumb={[
        {
          name: "Notification",
        },
        {
          name: "SMS",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-end items-center gap-2"}>
          <AuthWrapper hideChild onlyFor={RoleTypeEnum.ADMIN}>
            <MyButton
              colorType={"blue"}
              isOutline
              name={"Purchase SMS Package"}
              onClick={() => navigate(PageLinks.sms.purchase_package)}
            />
          </AuthWrapper>{" "}
          <AuthWrapper
            hideChild
            business_permission={BusinessPermissionEnum.SMS_CREATE}
          >
            <MyButton
              colorType={"primary"}
              name={"New SMS"}
              iconType={IconTypeEnum.ADD}
              onClick={() => navigate(PageLinks.sms.create)}
            />
          </AuthWrapper>
        </div>
        <TableComponent
          loading={{
            isLoading: isLoading,
          }}
          column={SMSTableColumns({})}
          dataSource={lists}
        />
        <Outlet />
      </div>
    </PageTemplate>
  );
}

export default SMSPage;
