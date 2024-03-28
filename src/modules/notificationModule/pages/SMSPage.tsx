import React, { useContext, useEffect } from "react";

import { Outlet, useNavigate } from "react-router-dom";

import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { AuthWrapper, MyButton, TableComponent } from "components";
import { BusinessPermissionEnum, IconTypeEnum, RoleTypeEnum } from "interfaces";

import { AppContext } from "context";
import SMSImage from "assets/images/sms.svg";

import { SMSDataContext } from "../context";
import { SMSTableColumns } from "../components";

function SMSPage() {
  const navigate = useNavigate();
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(SMSDataContext);
  const isSMSPackagePurchased =
    profileDetails?.tenant?.additional_purchase?.sms;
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
      {isSMSPackagePurchased ? (
        <div className={"flex flex-col gap-5"}>
          <div className={"flex justify-end items-center gap-2"}>
            <AuthWrapper
              hideChild
              business_permission={BusinessPermissionEnum.SMS_CREATE}
            >
              <MyButton
                isOutline
                size={"sm"}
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
      ) : (
        <div className={"flex flex-col items-center"}>
          <img src={SMSImage} alt={"sms"} className={"w-[300px] h-[300px]"} />
          <div className={"flex flex-col gap-4 items-center"}>
            <span className={"text-[14px]"}>
              You have not purchased SMS package yet, <br /> Please purchase a
              package to send SMS.
            </span>
            <div>
              <AuthWrapper hideChild onlyFor={RoleTypeEnum.ADMIN}>
                <MyButton
                  colorType={"blue"}
                  size={"sm"}
                  name={"Purchase Now"}
                  onClick={() => navigate(PageLinks.sms.purchase_package)}
                />
              </AuthWrapper>{" "}
            </div>
          </div>
        </div>
      )}
      <Outlet />
    </PageTemplate>
  );
}

export default SMSPage;
