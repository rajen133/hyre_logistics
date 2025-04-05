import React from "react";
import { NavLink, PageLinks } from "constant";
import { getIconsHandler } from "utils";
import { NavLink as RouterNavLink, useNavigate } from "react-router-dom";
import { useAppContext } from "context";
import { useAuthorization, useScreenSize } from "hooks";
import Logo from "assets/logo.jpg";
import { NavProfileContent } from "contents";
import { Popover } from "antd";

function NavComponent() {
  const { canAccess } = useAuthorization();
  const { userDetails } = useAppContext();
  const navigate = useNavigate();
  const { isSmScreen } = useScreenSize();
  const AccessMenuLink = NavLink?.filter((e) => {
    if (isSmScreen && !e?.showInMenu) return false;
    if (!e?.canAccessBy) {
      return true;
    }
    return canAccess(e?.canAccessBy);
  });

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
            "flex sm:flex-col sm:items-stretch items-center flex-row sm:justify-start justify-around w-full "
          }
        >
          {AccessMenuLink.map((e, key) => {
            const Icon = getIconsHandler(e?.icon);
            const shouldFocus = e?.path === PageLinks.shipmentRequest.create;
            return (
              <RouterNavLink key={key} to={e?.path}>
                <div
                  className={`flex w-full items-center sm:flex-row flex-col gap-3 ${shouldFocus ? "sm:bg-transparent  hover:bg-gray-100 bg-black sm:text-black text-white" : "bg-transparent text-black hover:bg-gray-100"} cursor-pointer p-3 rounded-md`}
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
              "sm:hidden block p-2 hover:bg-gray-100 border border-black rounded-full text-xs font-bold"
            }
          >
            {userDetails?.name?.first?.at(0) || "U"}
            {userDetails?.name?.last?.at(0) || "S"}
          </div>
        </div>
      </div>
      <div className={" sm:block hidden "}>
        <Popover content={<NavProfileContent />}>
          <div
            className={
              "flex items-center gap-3 p-2 rounded-md hover:bg-gray-100 cursor-pointer"
            }
          >
            <div
              onClick={() => navigate(PageLinks.dashboard.more)}
              className={
                " h-8 w-8 flex items-center justify-center hover:bg-gray-100  border-2 border-gray-500 text-gray-500 rounded-full text-xs font-bold"
              }
            >
              {userDetails?.name?.first?.at(0) || "U"}
              {userDetails?.name?.last?.at(0) || "S"}
            </div>
            <span className={"text-gray-500 text-sm"}>My Profile</span>
          </div>
        </Popover>
      </div>
    </div>
  );
}

export default NavComponent;
