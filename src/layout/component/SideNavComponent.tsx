import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import Logo from "assets/images/gsLogo.png";
import { IconTypeEnum, NavLinkInterface } from "interfaces";
import { getIconHelper } from "utils";
import { NavLinks } from "routes";
import "./styles.css";
function SideNavComponent() {
  return (
    <div
      data-testid={"sideNav-tId"}
      className={"bg-white p-5 border-r-2 border-gray-100"}
    >
      <div className={"flex flex-col gap-5"}>
        <img src={Logo} className={"w-[60px] h-[60px] object-contain"} />
        <div className={"flex flex-col gap-1"}>
          {NavLinks?.map((e, key) => {
            return <NavComponent link={e} key={key} />;
          })}
        </div>
      </div>
    </div>
  );
}

export const NavComponent = ({ link }: { link: NavLinkInterface }) => {
  const [isToggle, setToggle] = useState(false);
  const haveChildren = link?.children?.length > 0;
  const Icon = link?.icon;
  const DownIcon = getIconHelper(IconTypeEnum.DOWN);
  const UpIcon = getIconHelper(IconTypeEnum.UP);
  if (haveChildren) {
    return (
      <div>
        <div
          className={`flex items-center justify-between 
             sideNavInActive   sideNavLinkContainer
        `}
          onClick={() => setToggle((e) => !e)}
        >
          <div className={"flex items-center gap-2"}>
            {Icon && <Icon className={"h-[18px] w-[18px]"} />}
            <span className={"text-[14px] font-semibold "}>{link?.name}</span>
          </div>
          {isToggle ? <UpIcon /> : <DownIcon />}
        </div>
        {isToggle && (
          <div className={"ml-4 pl-2 border-l-2 "}>
            {link?.children?.map((e, key) => {
              return (
                <NavLink to={e.path} key={key}>
                  {({ isActive }) => {
                    return (
                      <div
                        className={`flex items-center gap-2 sideNavLinkContainer ${
                          isActive ? "sideNavActive" : "sideNavInActive"
                        } `}
                      >
                        <span className={"text-[14px] font-semibold "}>
                          {e?.name}
                        </span>
                      </div>
                    );
                  }}
                </NavLink>
              );
            })}
          </div>
        )}
      </div>
    );
  }
  return (
    <NavLink to={link?.path}>
      {({ isActive }) => {
        return (
          <div
            className={`flex items-center gap-2 sideNavLinkContainer ${
              isActive ? "sideNavActive" : "sideNavInActive"
            } `}
          >
            {Icon && <Icon className={"h-[18px] w-[18px]"} />}
            <span className={"text-[14px] font-semibold "}>{link?.name}</span>
          </div>
        );
      }}
    </NavLink>
  );
};

export default SideNavComponent;
