import React, { useContext, useRef } from "react";

import Popup from "reactjs-popup";
import { NavLink, useNavigate } from "react-router-dom";

import { TopNavLinks } from "routes";
import { getIconHelper } from "utils";
import { AppContext } from "context";
import Logo from "assets/images/gsLogo.png";
import { BreadcrumbInterface, IconTypeEnum } from "interfaces";

import "./styles.css";
import { MyNotificationModal } from "contents";

interface PropsInterface {
  title?: string;
  breadcrumb?: BreadcrumbInterface[];
  hideProfileDetails?: boolean;
}
function TopNavComponent({
  title,
  breadcrumb,
  hideProfileDetails,
}: PropsInterface) {
  const {
    handlers,
    state: { profileDetails },
  } = useContext(AppContext);
  const RightIcon = getIconHelper(IconTypeEnum.RIGHT);
  const LogoutIcon = getIconHelper(IconTypeEnum.LOG_OUT);
  const navigate = useNavigate();
  const imageRef = useRef(null);
  let filterBreadcrumb = breadcrumb?.filter((e) => e);
  return (
    <div className={"flex items-center justify-between py-4 "}>
      <div className={"flex flex-col"}>
        <h1 className={"font-displayBold text-[22px]"} id="top-nav-title">
          {title?.slice(0, 50)}
          {title?.length > 50 && "...."}
        </h1>
        {filterBreadcrumb?.length > 0 && (
          <div className={"flex gap-2"}>
            {filterBreadcrumb?.map((e, key) => {
              let isLastItem = key === filterBreadcrumb?.length - 1;
              return (
                <span
                  onClick={e?.path ? () => navigate(e?.path) : undefined}
                  key={key}
                  className={"flex items-center text-[14px]"}
                >
                  {e?.name} {!isLastItem && <RightIcon />}
                </span>
              );
            })}
          </div>
        )}
      </div>
      {!hideProfileDetails && (
        <div className={"flex items-center gap-4"}>
          <MyNotificationModal />
          <div className={"flex items-center gap-2 "}>
            <Popup
              key={`tp-sd`}
              position={"bottom right"}
              on={["click"]}
              contentStyle={{
                backgroundColor: "transparent",
                width: "250px",
                boxShadow: "none",
                border: "none",
              }}
              arrow={false}
              className={"shadow-lg"}
              trigger={() => (
                <button>
                  <div className={"flex items-center gap-2"}>
                    {profileDetails?.image ? (
                      <div
                        className={
                          " w-[40px] h-[40px] flex items-center bg-white  justify-center  rounded-full"
                        }
                      >
                        <img
                          ref={imageRef}
                          onError={() => {
                            if (imageRef?.current) {
                              imageRef.current.src = Logo;
                            }
                          }}
                          src={profileDetails?.image || Logo}
                          className={
                            "h-full w-full object-contain rounded-full"
                          }
                          alt={"profile"}
                        />
                      </div>
                    ) : (
                      <div
                        className={
                          "flex items-center justify-center bg-primary text-white font-semibold cursor-pointer rounded-full h-[40px] w-[40px] text-[16px]"
                        }
                      >
                        <span>{profileDetails?.name?.charAt(0)}</span>
                      </div>
                    )}
                    <div
                      className={
                        "flex  flex-col text-left w-[120px] overflow-hidden "
                      }
                    >
                      <span
                        title={profileDetails?.name}
                        className={
                          "font-semibold truncate text-[15px] text-black "
                        }
                      >
                        {profileDetails?.name}
                      </span>
                      <span className={" truncate text-[14px] text-gray-500 "}>
                        {profileDetails?.role?.role}
                      </span>
                    </div>
                  </div>
                </button>
              )}
            >
              <div
                className={
                  "flex flex-col gap-2  bg-white shadow-md  rounded-md"
                }
              >
                <span className={"font-bold px-3 pt-4 text-[14px]"}>
                  My Account
                </span>
                <div className={"flex flex-col"}>
                  {TopNavLinks.map((e) => {
                    const Icon = e?.icon;
                    return (
                      <NavLink
                        key={e?.id}
                        to={e?.path}
                        className="flex items-center gap-2 p-2 px-3 hover:bg-gray-50 text-[14px] text-gray-500"
                      >
                        <Icon />
                        <span>{e?.name}</span>
                      </NavLink>
                    );
                  })}
                </div>
              </div>
            </Popup>
            <div
              className="flex items-center gap-1 p-3 text-[18px] cursor-pointer text-gray-500"
              onClick={handlers?.logoutHandler}
            >
              <LogoutIcon />
              <span className={"text-[14px]"}>Logout</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TopNavComponent;
