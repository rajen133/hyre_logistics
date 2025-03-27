import React, { useState } from "react";
import { NavLink as RouterNavLink } from "react-router-dom";
import { useAuthorization } from "hooks";
import { AppIconType } from "interfaces";
import { NavLink } from "constant";
import { useAppContext } from "context";
import { getIconsHandler } from "utils";
import { EditUserProfile } from "contents";

function NavProfileContent({ showMoreNavLink }: { showMoreNavLink?: boolean }) {
  const {
    handler: { logoutHandler },
  } = useAppContext();
  const EditIcon = getIconsHandler(AppIconType.EDIT);
  const { userDetails } = useAppContext();
  const LogoutIcon = getIconsHandler(AppIconType.LOGOUT);
  const CheckIcon = getIconsHandler(AppIconType.CHECK);
  const [isEditProfile, setEditProfile] = useState(false);
  const MoreLink = NavLink.filter((e) => !e?.showInMenu); // TODO: perform authorization
  const { canAccess } = useAuthorization();
  const AccessMoreLink = MoreLink?.filter((e) => {
    if (!e?.canAccessBy) {
      return true;
    }
    return canAccess(e?.canAccessBy);
  });

  const Profile = (
    <div className={"flex flex-col sm:py-2 py-5 items-center justify-center"}>
      <div className={"flex flex-col items-center gap-4"}>
        <div className={"relative"}>
          <img
            className="sm:w-20 sm:h-20 h-28 w-28 rounded-full object-cover"
            src="https://randomuser.me/api/portraits/men/1.jpg" // TODO: Replace with the user's profile image URL
            alt="User profile"
          />
          <div
            className={
              "absolute sm:bottom-[-10px] bottom-1 right-1 bg-green-500 shadow-lg text-white rounded-full p-1 border-2 border-white"
            }
          >
            <CheckIcon className={"text-lg"} />
          </div>
        </div>
        <div className={"flex flex-col items-center gap-1"}>
          <span className={"text-xl font-medium"}>
            {userDetails?.name?.first || ""} {userDetails?.name?.last || ""}
          </span>
          {/*<span className={"text-sm text-gray-500"}>*/}
          {/*  Referral code: {userDetails?.referralCode}*/}
          {/*</span>*/}
          <div
            onClick={() => setEditProfile(true)}
            className={
              "flex cursor-pointer items-center gap-1 text-sm text-blue-600"
            }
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
      {Profile}
      <div
        className={
          "flex flex-col bg-white sm:border border-none rounded-lg overflow-hidden"
        }
      >
        {showMoreNavLink &&
          AccessMoreLink.map((e, key) => {
            const Icon = getIconsHandler(e?.icon);
            return (
              <RouterNavLink
                className={`flex border-b items-center justify-between cursor-pointer p-4 hover:bg-bgSecondary text-black hover:text-black`}
                key={key}
                to={e?.path}
              >
                <div className={"flex items-center gap-2"}>
                  <Icon className={"text-xl"} />
                  <span>{e?.name}</span>
                </div>
              </RouterNavLink>
            );
          })}
        <div
          onClick={async () => {
            await logoutHandler();
          }}
          className={`flex items-center gap-2 text-red-500 cursor-pointer  p-4 sm:p-2  hover:bg-bgSecondary `}
        >
          <LogoutIcon className={"text-xl"} />
          <span className={""}>Logout</span>{" "}
        </div>
      </div>
      {isEditProfile && (
        <EditUserProfile onClose={() => setEditProfile(false)} />
      )}
    </div>
  );
}

export default NavProfileContent;
