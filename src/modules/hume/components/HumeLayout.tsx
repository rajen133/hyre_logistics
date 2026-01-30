import React from "react";
import { NavLink as RouterNavLink, Outlet, useNavigate } from "react-router-dom";
import { PageLinks } from "constant";
import { AppIconType } from "interfaces";
import { getIconsHandler } from "utils";
import { MyButton } from "components";

const navItems = [
  {
    label: "Dashboard",
    path: PageLinks.hump.dashboard,
    icon: AppIconType.NOTIFICATION,
  },
  {
    label: "Campaigns",
    path: PageLinks.hump.campaign,
    icon: AppIconType.SEND,
  },
  {
    label: "Templates",
    path: PageLinks.hump.template,
    icon: AppIconType.RECEIPT,
  },
  {
    label: "Sender Address",
    path: PageLinks.hump.senderAddress,
    icon: AppIconType.CUSTOMER,
  },
  {
    label: "Reports",
    path: PageLinks.hump.reports,
    icon: AppIconType.WALLET,
  },
];

function HumpLayout() {
  const navigate = useNavigate();
  const BackIcon = getIconsHandler(AppIconType.BACK);

  return (
    <div className="h-full w-full">
      <div className="h-full w-full bg-white rounded-3xl sm:p-4 p-2">
        <div className="grid h-full sm:grid-cols-[220px_minmax(0,1fr)] grid-cols-1 gap-4">
          <aside className="h-full w-full bg-ash-50 rounded-2xl p-3 flex sm:flex-col flex-row sm:justify-between justify-start sm:gap-4 gap-2 overflow-x-auto">
            <div className="flex sm:flex-col flex-row gap-2 w-full">
              <div className="px-2 py-3 text-[12px] font-semibold text-gray-500 tracking-wide">
                HUMP
              </div>
              {navItems.map((item) => {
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
            </div>
            <div className="sm:flex hidden items-center justify-center">
              <MyButton
                iconType={AppIconType.BACK}
                name={"Back to Main App"}
                variant={"text"}
                size={"middle"}
                onClick={() => navigate(PageLinks.dashboard.list)}
              />
            </div>
            <div className="sm:hidden flex items-center justify-center">
              <button
                onClick={() => navigate(PageLinks.dashboard.list)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white shadow-sm text-gray-700"
              >
                <BackIcon className="text-[18px]" />
                <span className="text-[12px]">Back</span>
              </button>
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

export default HumpLayout;
