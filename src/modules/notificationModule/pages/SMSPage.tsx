import React, { useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { IconTypeEnum, BusinessPermissionEnum } from "interfaces";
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
        <div className={"flex justify-between items-center"}>
          <div></div>
          <AuthWrapper hideChild permission={BusinessPermissionEnum.SMS_CREATE}>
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
      </div>
    </PageTemplate>
  );
}

export default SMSPage;
