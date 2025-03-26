import React, { useState } from "react";
import { NavLink, PageLinks } from "constant";
import { getIconsHandler } from "utils";
import { AppIconType, INavigationItem } from "interfaces";
import { NavLink as RouterNavLink, useNavigate } from "react-router-dom";
import { useAppContext } from "context";
import { useAuthorization } from "hooks";
import Logo from "assets/logo.jpg";
import { EditUserProfile } from "contents";

function NavComponent() {
  const { canAccess } = useAuthorization();
  const { userDetails } = useAppContext();
  const MenuLink = NavLink.filter((e) => e?.showInMenu);
  const navigate = useNavigate();
  const AccessMenuLink = MenuLink?.filter((e) => {
    if (!e?.canAccessBy) {
      return true;
    }
    return canAccess(e?.canAccessBy);
  });

  const UserIcon = getIconsHandler(AppIconType.USER);

  return (
    <div
      className={
        "flex sm:flex-col flex-row justify-between border-r border-t sm:border-t-0 px-0 sm:px-3 py-0 sm:py-10 "
      }
    >
      <div className={"flex flex-col justify-center gap-5 w-full"}>
        <div className={"font-bold text-xl  sm:block hidden px-3"}>
          <img
            src={Logo}
            className={"h-[50px] object-contain rounded-md"}
            alt={"logo"}
          />
        </div>
        <div
          className={
            "flex sm:flex-col items-center flex-row sm:justify-start justify-around w-full "
          }
        >
          {AccessMenuLink.map((e, key) => {
            const Icon = getIconsHandler(e?.icon);
            const shouldFocus = e?.path === PageLinks.shipmentRequest.create;
            return (
              <RouterNavLink key={key} to={e?.path}>
                <div
                  className={`flex items-center sm:flex-row flex-col gap-3 ${shouldFocus ? "bg-black text-white" : "bg-transparent text-black hover:bg-gray-100"} cursor-pointer p-3 rounded-md`}
                >
                  <Icon className={"text-[24px]"} />
                  <span className={"text-[16px] sm:block hidden"}>
                    {e?.name}
                  </span>
                </div>
              </RouterNavLink>
            );
          })}
          <div
            onClick={() => navigate(PageLinks.dashboard.more)}
            className={
              "p-2 hover:bg-gray-100 border border-black rounded-full text-xs font-bold"
            }
          >
            {userDetails?.name?.first?.at(0) || "U"}
            {userDetails?.name?.last?.at(0) || "S"}
          </div>
        </div>
      </div>
    </div>
  );
}

const MoreMenuNavigation = ({ links }: { links: INavigationItem[] }) => {
  const {
    handler: { logoutHandler },
  } = useAppContext();
  const EditIcon = getIconsHandler(AppIconType.EDIT);
  const { userDetails } = useAppContext();
  const [isEditProfile, setEditProfile] = useState(false);

  return (
    <>
      <div className={"flex flex-col max-w-[200px]"}>
        <div className="max-w-sm rounded-lg overflow-hidden bg-bgSecondary gap-2 p-2 flex flex-col items-center">
          {/* Profile Image */}
          <img
            className="w-16 h-16 rounded-full object-cover"
            src="https://randomuser.me/api/portraits/men/1.jpg" // TODO: Replace with the user's profile image URL
            alt="User profile"
          />

          {/* User Name */}
          <span className="text-lg font-semibold text-gray-800 text-center leading-6 ">{`${userDetails?.name?.first || ""} ${userDetails?.name?.last || ""}`}</span>

          {/* Edit Profile Icon */}
          <div
            onClick={() => setEditProfile(true)}
            className="absolute top-4 text-lg right-4 text-gray-500 hover:text-gray-800 cursor-pointer"
          >
            <EditIcon />
          </div>

          {/* Referral Code */}
          <div className="flex items-center gap-2 text-gray-600">
            <span className="font-medium">Referral Code:</span>
            <span className="text-blue-500 uppercase">
              {userDetails?.referralCode}
            </span>
          </div>
        </div>
        {links.map((e, key) => {
          return (
            <RouterNavLink
              className={`flex items-center justify-between cursor-pointer px-4 py-2 rounded-md  hover:bg-bgSecondary text-black hover:text-black`}
              key={key}
              to={e?.path}
            >
              {e?.name}
            </RouterNavLink>
          );
        })}
        <div
          onClick={async () => {
            await logoutHandler();
          }}
          className={`flex items-center justify-between cursor-pointer  px-4 py-2 rounded-md hover:bg-bgSecondary border-t mt-2`}
        >
          <span className={"text-[14px] font-medium"}>Logout</span>{" "}
        </div>
      </div>
      {isEditProfile && (
        <EditUserProfile onClose={() => setEditProfile(false)} />
      )}
    </>
  );
};

export default NavComponent;
