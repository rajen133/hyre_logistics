import React from "react";
import { NavLink } from "constant";
import { getIconsHandler } from "utils";
import { AppIconType, INavigationItem } from "interfaces";
import { Popover } from "antd";
import { NavLink as RouterNavLink } from "react-router-dom";
import { useAppContext } from "context";
import { useAuthorization } from "hooks";
function NavComponent() {
  const { currentRole } = useAuthorization();
  const MenuLink = NavLink.filter((e) => e?.showInMenu);
  const MoreLink = NavLink.filter((e) => !e?.showInMenu); // TODO: perform authorization
  const MoreIcon = getIconsHandler(AppIconType.MORE_MENU);

  const userRole = currentRole;

  const AccessMenuLink = MenuLink?.filter((e) => {
    if (!e?.canAccessBy) {
      return true;
    }
    if (typeof e?.canAccessBy === "string") {
      return e?.canAccessBy === userRole;
    } else {
      return e?.canAccessBy?.some((_e) => _e === userRole);
    }
  });

  return (
    <div className={"fixed left-0 bottom-10 flex justify-center  w-screen "}>
      <div
        className={
          "flex items-center justify-between gap-5 p-5 rounded-md shadow-sm border min-w-[500px] bg-white px-10"
        }
      >
        {AccessMenuLink.map((e, key) => {
          const Icon = getIconsHandler(e?.icon);
          return (
            <RouterNavLink key={key} to={e?.path}>
              {({ isActive }) => {
                return (
                  <div
                    className={`flex flex-col gap-[4px] items-center cursor-pointer ${isActive ? "text-black" : "text-lightGray hover:text-black"}`}
                  >
                    <Icon className={"w-[28px] h-[28px]"} />
                    <span className={"text-[14px]"}>{e?.name}</span>
                  </div>
                );
              }}
            </RouterNavLink>
          );
        })}
        <Popover
          arrow={false}
          placement={"rightBottom"}
          content={<MoreMenuNavigation links={MoreLink} />}
        >
          <div
            className={`flex flex-col gap-[4px] items-center cursor-pointer text-lightGray`}
          >
            <MoreIcon className={"w-[28px] h-[28px]"} />
            <span className={"text-[14px]"}>More</span>
          </div>
        </Popover>
      </div>
    </div>
  );
}

const MoreMenuNavigation = ({ links }: { links: INavigationItem[] }) => {
  const RightArrow = getIconsHandler(AppIconType.RIGHT_ARROW);
  const {
    handler: { logoutHandler },
  } = useAppContext();

  return (
    <div className={"flex flex-col gap-3 min-h-[400px] max-w-[350px]"}>
      {links.map((e, key) => {
        const Icon = getIconsHandler(e?.icon);
        return (
          <div key={key} className={"flex flex-col  rounded-md bg-[#F3F3F3]"}>
            <div className={"flex items-center gap-2 p-3 pb-0"}>
              <Icon className={"w-[24px] h-[24px]"} />{" "}
              <span className={"text-[18px] font-medium"}>{e?.name}</span>
            </div>
            <div className={"flex flex-col "}>
              {e?.children?.map((child, key) => {
                const isLastKey = key === e?.children?.length - 1;
                return (
                  <RouterNavLink
                    className={`px-2 py-2 ${!isLastKey && "border-b"}  border-gray-300 hover:bg-gray-200`}
                    key={key}
                    to={child?.path}
                  >
                    <div className={`flex flex-col gap-1`}>
                      <span className={"text-[14px] font-medium"}>
                        {child?.name}
                      </span>{" "}
                      <p className={"text-[12px] text-gray-500 leading-3"}>
                        {child?.description}
                      </p>
                    </div>
                  </RouterNavLink>
                );
              })}
            </div>
          </div>
        );
      })}
      <div
        onClick={async () => {
          await logoutHandler();
        }}
        className={`flex items-center justify-between cursor-pointer`}
      >
        <div className={"flex flex-col gap-1"}>
          <span className={"text-[14px] font-medium"}>Logout</span>{" "}
          <p className={"text-[12px] text-gray-500 leading-3"}>
            Logout from Hyre app
          </p>
        </div>
        <RightArrow className={"text-[30px] text-gray-500"} />
      </div>
    </div>
  );
};

export default NavComponent;
