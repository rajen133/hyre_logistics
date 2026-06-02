import React, { useEffect, useState } from "react";
import {
  NavLink as RouterNavLink,
  Outlet,
  useLocation,
  useNavigate,
  Navigate,
} from "react-router-dom";
import { PageLinks } from "constant";
import { AccessPolicyEnum, AppIconType } from "interfaces";
import { getIconsHandler } from "utils";
import { MyButton, NavProfileContent, ViewFile } from "components";
import { useAuthorization } from "hooks";
import { useAppContext } from "context";
import { Popover } from "antd";
import { useHumeAccess } from "../access";

const navItems = [
  {
    label: "Dashboard",
    path: PageLinks.hume.dashboard,
    icon: AppIconType.NOTIFICATION,
    accessKey: "canReadCampaigns",
  },
  {
    label: "Contact Lists",
    path: PageLinks.hume.contactLists,
    icon: AppIconType.CUSTOMER,
    accessKey: "canReadContactLists",
  },
  {
    label: "Templates",
    path: PageLinks.hume.template,
    icon: AppIconType.RECEIPT,
    accessKey: "canReadTemplates",
  },
  {
    label: "Campaigns",
    path: PageLinks.hume.campaign,
    icon: AppIconType.SEND,
    accessKey: "canReadCampaigns",
  },
  {
    label: "Actions",
    path: PageLinks.hume.actions,
    icon: AppIconType.CONFIGURE,
    accessKey: "canReadActionMappings",
  },
] as const;

function HumeLayout() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const UserIcon = getIconsHandler(AppIconType.USER);
  const DownIcon = getIconsHandler(AppIconType.DOWN);
  const SettingsIcon = getIconsHandler(AppIconType.CONFIGURE);
  const { userDetails } = useAppContext();
  const { canAccessRequirement } = useAuthorization();
  const {
    canReadActionMappings,
    canReadCampaigns,
    canReadContactLists,
    canReadMessages,
    canReadSenderAddresses,
    canReadTemplates,
    firstAccessibleRoute,
  } = useHumeAccess();
  const canView = canAccessRequirement(AccessPolicyEnum.APPS);
  const sidebarDisplayPicture = userDetails?.displayPicture;
  const isSettingsRoute = pathname.startsWith(PageLinks.hume.settings);
  const [isSettingsExpanded, setIsSettingsExpanded] = useState(isSettingsRoute);
  const visibleNavItems = navItems.filter((item) => {
    switch (item.accessKey) {
      case "canReadCampaigns":
        return canReadCampaigns;
      case "canReadContactLists":
        return canReadContactLists;
      case "canReadTemplates":
        return canReadTemplates;
      case "canReadActionMappings":
        return canReadActionMappings;
      default:
        return false;
    }
  });
  const canOpenSettings = canReadSenderAddresses || canReadMessages;

  useEffect(() => {
    setIsSettingsExpanded(isSettingsRoute);
  }, [isSettingsRoute]);

  if (!canView) {
    return <Navigate to={PageLinks.apps.root} replace />;
  }

  if (!firstAccessibleRoute) {
    return <Navigate to={PageLinks.apps.root} replace />;
  }

  return (
    <div className="h-full w-full">
      <div className="h-full w-full bg-white rounded-3xl sm:p-4 p-2">
        <div className="grid h-full sm:grid-cols-[220px_minmax(0,1fr)] grid-cols-1 gap-4">
          <aside className="h-full w-full bg-ash-50 rounded-2xl p-3 flex sm:flex-col flex-row sm:justify-between justify-start sm:gap-4 gap-2 overflow-x-auto">
            <div className="flex sm:flex-col flex-row gap-2 w-full">
              <div className="flex items-center gap-3 px-2 py-3">
                <img
                  src={"/logo.jpg"}
                  className={"h-[36px] w-[36px] object-contain rounded-xl"}
                  alt={"logo"}
                />
                <div className="text-[12px] font-semibold text-gray-500 tracking-wide">HUME</div>
              </div>
              {visibleNavItems.map((item) => {
                const Icon = getIconsHandler(item.icon);
                return (
                  <RouterNavLink key={item.path} to={item.path}>
                    {({ isActive }) => (
                      <div
                        className={`flex items-center gap-2 sm:w-full w-max px-3 py-2 rounded-xl transition-all ${
                          isActive
                            ? "bg-white shadow-sm text-gray-800"
                            : "text-gray-500 hover:bg-white/70 hover:text-gray-700"
                        }`}
                      >
                        <Icon className="text-[18px]" />
                        <span className="text-[13px] font-medium">{item.label}</span>
                      </div>
                    )}
                  </RouterNavLink>
                );
              })}
              {canOpenSettings && (
                <div className="mt-2 flex w-full flex-col gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      setIsSettingsExpanded((prev) => !prev);
                    }}
                    className={`flex items-center justify-between gap-2 sm:w-full w-max px-3 py-2 rounded-xl transition-all ${
                      isSettingsRoute || isSettingsExpanded
                        ? "bg-white shadow-sm text-gray-800"
                        : "text-gray-500 hover:bg-white/70 hover:text-gray-700"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <SettingsIcon className="text-[18px]" />
                      <span className="text-[13px] font-medium">Settings</span>
                    </div>
                    <DownIcon
                      className={`text-[16px] transition-transform duration-200 ${
                        isSettingsExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isSettingsExpanded && (
                    <div className="flex flex-col gap-1 pl-3">
                      {canReadSenderAddresses && (
                        <RouterNavLink to={PageLinks.hume.senderAddress}>
                          {({ isActive }) => {
                            const SenderIcon = getIconsHandler(AppIconType.SEND);
                            return (
                              <div
                                className={`flex items-center gap-2 sm:w-full w-max px-3 py-2 rounded-xl transition-all ${
                                  isActive
                                    ? "bg-white shadow-sm text-gray-800"
                                    : "text-gray-500 hover:bg-white/70 hover:text-gray-700"
                                }`}
                              >
                                <SenderIcon className="text-[16px]" />
                                <span className="text-[13px] font-medium">Sender Address</span>
                              </div>
                            );
                          }}
                        </RouterNavLink>
                      )}
                      {canReadMessages && (
                        <RouterNavLink to={PageLinks.hume.usage}>
                          {({ isActive }) => {
                            const UsageIcon = getIconsHandler(AppIconType.RECEIPT);
                            return (
                              <div
                                className={`flex items-center gap-2 sm:w-full w-max px-3 py-2 rounded-xl transition-all ${
                                  isActive
                                    ? "bg-white shadow-sm text-gray-800"
                                    : "text-gray-500 hover:bg-white/70 hover:text-gray-700"
                                }`}
                              >
                                <UsageIcon className="text-[16px]" />
                                <span className="text-[13px] font-medium">Usage</span>
                              </div>
                            );
                          }}
                        </RouterNavLink>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
            <div className="flex flex-col gap-2 sm:items-stretch items-center">
              <MyButton
                iconType={AppIconType.BACK}
                name={"Back to Apps"}
                variant={"text"}
                size={"middle"}
                onClick={() => navigate(PageLinks.apps.root)}
              />
              <Popover placement="rightTop" content={<NavProfileContent />}>
                <div className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-gray-600 hover:bg-white/80 transition-all cursor-pointer">
                  {sidebarDisplayPicture ? (
                    <div className="h-[18px] w-[18px] rounded-full overflow-hidden">
                      <ViewFile
                        canPreview={false}
                        name={[sidebarDisplayPicture]}
                        className="h-full w-full min-h-0 min-w-0 max-h-full max-w-full object-cover"
                      />
                    </div>
                  ) : (
                    <UserIcon className="text-[18px]" />
                  )}
                  <span className="text-[12px]">Profile</span>
                </div>
              </Popover>
            </div>
          </aside>
          <div className="h-full w-full overflow-hidden">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}

export default HumeLayout;
