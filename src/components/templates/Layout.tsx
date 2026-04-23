import React from "react";
import { useAppContext } from "context";
import { useAuthorization, useScreenSize } from "hooks";
import { NavLink, PageLinks } from "constant";
import { NavLink as RouterNavLink, useLocation, useNavigate } from "react-router-dom";
import { getIconsHandler, toAccessRequirement } from "utils";
import { AppIconType, UserType } from "interfaces";
import { Popover } from "antd";
import { NavProfileContent, ViewFile } from "components";

function Index({ children }) {
  const { isAuthenticated, userDetails } = useAppContext();
  const role = userDetails?.userType;
  const {
    size: { height },
  } = useScreenSize();
  const { pathname } = useLocation();
  const allowedPages = [PageLinks.dashboard.list, PageLinks.dashboard.more];
  const { isSmScreen } = useScreenSize();
  const isHumeRoute = pathname?.startsWith(PageLinks.hume.root);
  const showNav =
    !isHumeRoute &&
    (allowedPages.some((e) => e.includes(pathname)) || !isSmScreen) &&
    isAuthenticated;

  return (
    <div
      style={{
        height: `${height}px`,
      }}
      className={`w-screen overflow-y-auto hide-scrollbar grid ${
        showNav ? " sm:grid-cols-[100px_auto] sm:grid-rows-1 grid-rows-[auto_80px] col" : ""
      }`}
    >
      {showNav && <NavComponent />}
      <div
        className={
          "h-full overflow-y-auto sm:order-last order-first hide-scrollbar sm:px-5 px-2 sm:py-5 py-2"
        }
      >
        {children}
      </div>
    </div>
  );
}

function NavComponent() {
  const { userDetails, isAuthenticating } = useAppContext();
  const { canAccessRequirement } = useAuthorization();
  const UserIcon = getIconsHandler(AppIconType.USER);
  const navigate = useNavigate();
  const { isSmScreen } = useScreenSize();
  const { pathname } = useLocation();
  const AccessMenuLink = NavLink?.filter((e) => {
    if (isSmScreen && e?.hideFromMenuInSmScreen) return false;
    if (!e?.showInMenu) return false;
    if (!e?.accessRequirement && !e?.canAccessBy) {
      return true;
    }
    return canAccessRequirement(toAccessRequirement(e.accessRequirement, e.canAccessBy));
  });
  const appsLink = AccessMenuLink.find((e) => e?.path === PageLinks.apps.root);
  const mainMenuLinks = AccessMenuLink.filter((e) => e?.path !== PageLinks.apps.root);

  // Role based dashboard label
  const role = userDetails?.userType;
  const sidebarDisplayPicture = userDetails?.displayPicture;

  if (isAuthenticating || !role) return null;

  const getRoleLabel = () => {
    switch (role) {
      case UserType.USER:
        return "";

      case UserType.INTERNATIONAL_CARGO_VENDOR:
        return userDetails?.vendor?.name || "Vendor";

      default:
        return "Admin";
    }
  };
  const roleLabel = getRoleLabel();

  const sidebarClasses = role === UserType.HYRE ? "bg-[#4B5563] text-[#E5E7EB]" : "bg-ash-100";
  return (
    <div
      className={`flex sm:justify-between items-center justify-stretch sm:flex-col flex-row 
      rounded-t-lg sm:rounded-t-none sm:rounded-r-lg ${sidebarClasses}`}
    >
      <div className={"sm:mt-[25px] mt-0 w-full sm:p-0 px-5"}>
        <div className={"  justify-center sm:flex hidden"}>
          <img src={"/logo.jpg"} className={"h-[50px] object-contain rounded-2xl"} alt={"logo"} />
        </div>
        <div
          className={
            "flex sm:flex-col flex-row items-center sm:justify-stretch justify-between gap-2 sm:mt-[25px] mt-0"
          }
        >
          {mainMenuLinks.map((e, key) => {
            const Icon = getIconsHandler(e?.icon);
            return (
              <RouterNavLink key={key} to={e?.path}>
                {({ isActive }) => {
                  return (
                    <div className={`flex flex-col gap-1 items-center text-center transition-all`}>
                      <div
                        className={`p-2 rounded-xl transition-all ${
                          role === UserType.HYRE
                            ? isActive
                              ? "bg-ash-200 text-gray-700"
                              : "text-white opacity-80 hover:opacity-100"
                            : isActive
                              ? "bg-ash-200 text-gray-500"
                              : "text-gray-500"
                        }`}
                      >
                        <Icon className={"text-[24px] "} />
                      </div>
                      <span
                        className={`sm:block hidden text-[12px] ${
                          role === UserType.HYRE ? "text-[#E5E7EB]" : "text-gray-500"
                        }`}
                      >
                        {e?.name}
                      </span>
                    </div>
                  );
                }}
              </RouterNavLink>
            );
          })}
          <div
            onClick={() => navigate(PageLinks.dashboard.more)}
            className={`bg-ash-400 text-ash-100 rounded-full cursor-pointer sm:hidden block ${
              sidebarDisplayPicture
                ? "h-[40px] w-[40px] p-0 overflow-hidden"
                : "p-2 flex items-center justify-center"
            }`}
          >
            {sidebarDisplayPicture ? (
              <ViewFile
                canPreview={false}
                name={[sidebarDisplayPicture]}
                className="h-[40px] w-[40px] min-h-[40px] min-w-[40px] max-h-[40px] max-w-[40px] object-cover"
              />
            ) : (
              <UserIcon />
            )}
          </div>
        </div>
      </div>
      <div className="pb-[24px] sm:flex hidden justify-center">
        <div className="flex flex-col items-center gap-3">
          {appsLink && (
            <RouterNavLink to={appsLink.path}>
              {({ isActive }) => {
                const Icon = getIconsHandler(appsLink.icon);
                return (
                  <div className={`flex flex-col gap-1 items-center text-center transition-all`}>
                    <div
                      className={`p-2 rounded-xl transition-all ${
                        role === UserType.HYRE
                          ? isActive
                            ? "bg-ash-200 text-gray-700"
                            : "text-white opacity-80 hover:opacity-100"
                          : isActive
                            ? "bg-ash-200 text-gray-500"
                            : "text-gray-500"
                      }`}
                    >
                      <Icon className={"text-[24px] "} />
                    </div>
                    <span
                      className={`sm:block hidden text-[12px] ${
                        role === UserType.HYRE ? "text-[#E5E7EB]" : "text-gray-500"
                      }`}
                    >
                      {appsLink.name}
                    </span>
                  </div>
                );
              }}
            </RouterNavLink>
          )}
          <Popover placement="rightTop" content={<NavProfileContent />}>
            <div
              className={`bg-ash-400 text-ash-100 rounded-full cursor-pointer ${
                sidebarDisplayPicture
                  ? "h-[40px] w-[40px] p-0 overflow-hidden"
                  : "p-2 flex items-center justify-center"
              }`}
            >
              {sidebarDisplayPicture ? (
                <ViewFile
                  canPreview={false}
                  name={[sidebarDisplayPicture]}
                  className="h-[40px] w-[40px] min-h-[40px] min-w-[40px] max-h-[40px] max-w-[40px] object-cover"
                />
              ) : (
                <UserIcon />
              )}
            </div>
          </Popover>
          <span
            title={roleLabel}
            className={`sm:block hidden text-[12px] ${
              role === UserType.HYRE ? "text-[#E5E7EB]" : "text-gray-500"
            }`}
          >
            <span className="block max-w-[72px] truncate text-center">{roleLabel}</span>
          </span>
        </div>
      </div>
    </div>
  );
}

export default Index;
