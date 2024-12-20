import React, { useContext, useMemo, useRef, useState } from "react";

import { NavLink, useNavigate } from "react-router-dom";

import Logo from "assets/images/gsLogo.png";

import { IconTypeEnum, NavLinkInterface, RoleTypeEnum } from "interfaces";
import { NavLinks, PageLinks } from "routes";
import { useAuthorizationHook } from "hooks";
import { getIconHelper } from "utils";
import { AppContext } from "context";

import "./styles.css";

function SideNavComponent() {
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const navigate = useNavigate();
  const [globalActiveState, setGlobalActiveState] = useState(null);
  const { getAuthorizeNavLinks, checkRoleType } = useAuthorizationHook();
  const isSuperAdmin = checkRoleType(RoleTypeEnum.SUPER_ADMIN);
  const isLocalLevel = checkRoleType(RoleTypeEnum.LOCAL_LEVEL);
  const authorizedNavLinks = useMemo(() => {
    return getAuthorizeNavLinks(NavLinks);
  }, [
    profileDetails?.preference?.features?.show_stream,
    profileDetails?.preference?.features?.show_level,
    profileDetails?.preference?.features?.show_house,
  ]);
  const imageRef = useRef(null);
  return (
    <div
      data-testid={"sideNav-tId"}
      className={"grid overflow-y-scroll hideScroll p-5 pr-1  select-none"}
    >
      <div className={"flex flex-col gap-5"}>
        <div
          onClick={() => navigate(PageLinks.dashboard)}
          className={"flex items-center gap-3 w-full cursor-pointer"}
        >
          <img
            alt={"logo"}
            ref={imageRef}
            onError={() => {
              if (imageRef?.current) {
                imageRef.current.src = Logo;
              }
            }}
            src={profileDetails?.tenant?.logo || Logo}
            className={"w-[40px] h-[40px] object-contain bg-white rounded-md"}
          />
          <div className={"flex flex-col"}>
            {isSuperAdmin || isLocalLevel ? (
              <span>GSCAPS</span>
            ) : (
              <span
                title={profileDetails?.tenant?.name}
                className={
                  "font-displaySemiBold uppercase text-[14px] text-black "
                }
              >
                {profileDetails?.tenant?.name?.slice(0, 15)}
                {profileDetails?.tenant?.name?.length > 15 ? "..." : ""}
              </span>
            )}
          </div>
        </div>
        <div className={"flex flex-col gap-1"}>
          {authorizedNavLinks?.map((e) => {
            if (e?.children?.length > 0) {
              const isActive = e?.name == globalActiveState;
              return (
                <GroupNavComponent
                  isGlobalActive={isActive}
                  setActiveGroupHandler={(id) =>
                    setGlobalActiveState(globalActiveState === id ? null : id)
                  }
                  key={e?.name}
                  link={e}
                >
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
              return (
                <SingleNavComponent
                  setGlobalActiveHandler={() => setGlobalActiveState(null)}
                  link={e}
                  key={e?.name}
                />
              );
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
  isGlobalActive,
  setActiveGroupHandler,
}: {
  link: NavLinkInterface;
  children: any;
  isGlobalActive?: boolean;
  setActiveGroupHandler?(id: string);
}) => {
  const [isToggle, setToggle] = useState(false);
  const Icon = link?.icon;
  const DownIcon = getIconHelper(IconTypeEnum.DOWN);
  const UpIcon = getIconHelper(IconTypeEnum.UP);
  const hasGlobalController = typeof setActiveGroupHandler === "function";
  return (
    <div>
      <div
        className={`flex items-center justify-between 
             sideNavInActive   sideNavLinkContainer
        `}
        onClick={() => {
          if (hasGlobalController) {
            setActiveGroupHandler(link?.name);
          } else {
            setToggle((e) => !e);
          }
        }}
      >
        <div className={"flex items-center gap-2"}>
          {Icon && <Icon className={"h-[18px] w-[18px]"} />}
          <span id={link?.id ?? ""} className={"text-[14px] font-semibold "}>
            {link?.name}
          </span>
        </div>
        {isToggle ? <UpIcon /> : <DownIcon />}
      </div>
      {((hasGlobalController && isGlobalActive) || isToggle) && (
        <div className={"ml-4 pl-2 border-l-2 "}>{children}</div>
      )}
    </div>
  );
};

export const SingleNavComponent = ({
  link,
  setGlobalActiveHandler,
}: {
  link: NavLinkInterface;
  setGlobalActiveHandler?();
}) => {
  const Icon = link?.icon;

  return (
    <NavLink to={link?.path} end onClick={setGlobalActiveHandler}>
      {({ isActive }) => {
        return (
          <div
            className={`flex items-center gap-2 sideNavLinkContainer ${
              isActive ? "sideNavActive" : "sideNavInActive"
            } `}
          >
            {Icon && <Icon className={"h-[18px] w-[18px]"} />}
            <span id={link?.id ?? ""} className={"text-[14px] font-semibold "}>
              {link?.name}
            </span>
          </div>
        );
      }}
    </NavLink>
  );
};

export default SideNavComponent;
