import React, { useState } from "react";
import { NavLink as RouterNavLink } from "react-router-dom";
import { useAuthorization, useScreenSize } from "hooks";
import { AppIconType, KycStatusEnum, UserType } from "interfaces";
import { NavLink } from "constant";
import { useAppContext } from "context";
import { getIconsHandler } from "utils";
import { ViewFile, EditUserProfile } from "components";

function NavProfileContent({ showMoreNavLink }: { showMoreNavLink?: boolean }) {
  const {
    handler: { logoutHandler },
  } = useAppContext();
  const EditIcon = getIconsHandler(AppIconType.EDIT);
  const { userDetails } = useAppContext();
  const LogoutIcon = getIconsHandler(AppIconType.LOGOUT);
  const CheckIcon = getIconsHandler(AppIconType.CHECK);
  const { isSmScreen } = useScreenSize();
  const [isEditProfile, setEditProfile] = useState(false);
  const MoreLink = NavLink.filter((e) => !e?.showInMenu);
  const { canAccess } = useAuthorization();
  const AccessMoreLink = MoreLink?.filter((e) => {
    if (!e?.canAccessBy) {
      return true;
    }
    return canAccess(e?.canAccessBy);
  });
  const isVerified = userDetails?.kycStatus === KycStatusEnum.VERIFIED;
  const fullName = `${userDetails?.name?.first || ""} ${userDetails?.name?.last || ""}`.trim();
  const isVendor = userDetails?.userType === UserType.INTERNATIONAL_CARGO_VENDOR;
  const vendorName = userDetails?.vendor?.name?.trim() || "Vendor";
  const personalName = fullName || "User";
  const primaryName = isVendor ? vendorName : personalName;

  const Profile = (
    <div className={"flex flex-col sm:py-2 py-5 items-center justify-center"}>
      <div className={"flex flex-col items-center gap-4"}>
        {userDetails?.displayPicture && (
          <div className={"relative h-20 w-20"}>
            <div
              className={
                "h-20 w-20 rounded-full bg-ash-100 overflow-hidden flex items-center justify-center"
              }
            >
              <ViewFile
                canPreview={false}
                name={[userDetails?.displayPicture]}
                className={"h-full w-full object-cover"}
              />
            </div>
            {isVerified && (
              <div
                className={
                  "absolute -bottom-0.5 -right-0.5 bg-green-500 shadow-lg text-white rounded-full p-1 border-2 border-white"
                }
              >
                <CheckIcon className={"text-xs"} />
              </div>
            )}
          </div>
        )}
        <div className={"flex flex-col items-center"}>
          <span
            title={primaryName}
            className={"text-xl font-semibold max-w-[200px] truncate text-center"}
          >
            {primaryName}
          </span>
          {isVendor && (
            <span
              title={personalName}
              className={"text-xs text-gray-500 max-w-[200px] truncate text-center mt-0.5"}
            >
              {personalName}
            </span>
          )}
          <span className={"text-sm text-gray-500"}>{userDetails?.email}</span>
          <div
            onClick={() => setEditProfile(true)}
            className={"flex cursor-pointer items-center gap-1 text-sm text-blue-600 mt-1"}
          >
            <EditIcon />
            <span>Edit Profile</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className={"min-w-[200px]"}>
      {(!showMoreNavLink || isSmScreen) && Profile}
      <div className={"flex flex-col"}>
        <div className={"grid sm:grid-cols-3 grid-cols-1"}>
          {showMoreNavLink &&
            AccessMoreLink.map((e, key) => {
              const Icon = getIconsHandler(e?.icon);
              return (
                <RouterNavLink
                  className={
                    "flex items-center gap-2 cursor-pointer sm:p-4 p-2 hover:bg-ash-100 rounded-md"
                  }
                  key={key}
                  to={e?.path}
                >
                  <Icon className={"text-2xl"} />
                  <span className={"text-base"}>{e?.name}</span>
                </RouterNavLink>
              );
            })}
        </div>
        {(!showMoreNavLink || isSmScreen) && (
          <div
            onClick={async () => {
              await logoutHandler(userDetails?.userType);
            }}
            className={
              "flex items-center gap-2 cursor-pointer text-red-500 p-2 hover:bg-ash-100 rounded-md"
            }
          >
            <LogoutIcon className={"text-xl "} />
            <span className={""}>Logout</span>{" "}
          </div>
        )}
      </div>
      {isEditProfile && <EditUserProfile onClose={() => setEditProfile(false)} />}
    </div>
  );
}

export default NavProfileContent;
