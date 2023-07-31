import React, { useId, useState } from "react";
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
      className={"p-5 border-r-2 border-gray-100 select-none"}
    >
      <div className={"flex flex-col gap-5"}>
        <img src={Logo} className={"w-[60px] h-[60px] object-contain"} />
        <div className={"flex flex-col gap-1"}>
          {NavLinks?.map((e) => {
            if (e?.children?.length > 0) {
              return (
                <GroupNavComponent key={e?.name} link={e}>
                  {e?.children?.map((f) => {
                    if (f?.children?.length > 0) {
                      return (
                        <GroupNavComponent link={f} key={f?.name}>
                          {f?.children?.map((g) => {
                            return (
                              <SingleNavComponent link={g} key={g?.name} />
                            );
                          })}
                        </GroupNavComponent>
                      );
                    } else {
                      return <SingleNavComponent link={f} key={f?.name} />;
                    }
                  })}
                </GroupNavComponent>
              );
            } else {
              return <SingleNavComponent link={e} key={e?.name} />;
            }
          })}
        </div>
      </div>
    </div>
  );
}

export const GroupNavComponent = ({
  link,
  children,
}: {
  link: NavLinkInterface;
  children: any;
}) => {
  const [isToggle, setToggle] = useState(false);
  const Icon = link?.icon;
  const DownIcon = getIconHelper(IconTypeEnum.DOWN);
  const UpIcon = getIconHelper(IconTypeEnum.UP);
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
      {isToggle && <div className={"ml-4 pl-2 border-l-2 "}>{children}</div>}
    </div>
  );
};

export const SingleNavComponent = ({ link }: { link: NavLinkInterface }) => {
  const Icon = link?.icon;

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
