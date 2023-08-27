import React, { useContext } from "react";

import { MyButton } from "components";
import { PageTemplate } from "templates";
import { AppContext } from "context";
import { getIconHelper } from "utils";
import { IconTypeEnum } from "interfaces";

function ChangePasswordPage() {
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const EmailIcon = getIconHelper(IconTypeEnum.EMAIL);
  const PhoneIcon = getIconHelper(IconTypeEnum.PHONE);
  const RoleIcon = getIconHelper(IconTypeEnum.KEY);
  return (
    <PageTemplate
      transparentBg={true}
      breadcrumb={[
        {
          name: "Profile",
        },
      ]}
      title={"Profile"}
    >
      <div className={"grid grid-cols-2 gap-8"}>
        <div className={"p-5 rounded-xl bg-white shadow-sm"}>
          <div className={"flex flex-col gap-2"}>
            <div
              className={"flex items-center justify-center rounded-md bg-white"}
            >
              {profileDetails?.image && (
                <img
                  alt={"profile-image"}
                  className={"h-[200px]  object-contain"}
                  src={profileDetails?.image}
                />
              )}
            </div>
            <div className={"flex justify-between items-center"}>
              <h2 className={"font-semibold text-[18px]"}>
                {profileDetails?.name}
              </h2>
              <MyButton name={"Edit"} size={"md"} colorType={"white"} />
            </div>
            <div className={"flex items-center gap-2"}>
              <EmailIcon className={"text-gray-500"} />
              <span>{profileDetails?.email || "-"}</span>
            </div>
            <div className={"flex items-center gap-2"}>
              <RoleIcon className={"text-gray-500"} />
              <span>{profileDetails?.role?.role || "-"}</span>
            </div>
          </div>
        </div>
        <div>
          <div
            className={"flex flex-col gap-5 bg-white shadow-sm p-3 rounded-xl"}
          >
            <h2
              className={
                "font-semibold text-[18px] text-gray-500 border-b-2 pb-2"
              }
            >
              Organization Details{" "}
            </h2>
            <div className={"flex items-start gap-5"}>
              <div>
                <img
                  alt={"organization-image"}
                  src={profileDetails?.tenant?.logo}
                  className={"h-[80px] w-[80px]"}
                />
              </div>
              <div className={"flex flex-col gap-1"}>
                <b>{profileDetails?.tenant?.name}</b>
                <div className={"flex items-center gap-2"}>
                  <EmailIcon className={"text-gray-500 text-[16px]"} />
                  <span>{profileDetails?.tenant?.email || "-"}</span>
                </div>{" "}
                <div className={"flex items-center gap-2"}>
                  <PhoneIcon className={"text-gray-500 text-[16px]"} />
                  <span>{profileDetails?.tenant?.contact_number}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTemplate>
  );
}

export default ChangePasswordPage;
