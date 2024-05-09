import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "context";
import { SideNavComponent } from "./component";
import { getIconHelper } from "utils";
import { IconTypeEnum } from "interfaces";

function Index({ children }) {
  const {
    state: { isAuthenticated, profileDetails },
    handlers: { editUserPreferenceHandler },
  } = useContext(AppContext);
  const [showSideBar, setSideBar] = useState(true);
  const [sideBarHover, setSideBarHover] = useState(false);
  useEffect(() => {
    if (profileDetails?.preference?.hide_side_bar && isAuthenticated) {
      setSideBar(false);
    }
  }, [profileDetails?.preference?.hide_side_bar, isAuthenticated]);
  const LeftIcon = getIconHelper(IconTypeEnum.LEFT);
  const RightIcon = getIconHelper(IconTypeEnum.RIGHT);

  const onToggleSideBarHandler = (status: boolean) => {
    let payload = {
      preference: [
        {
          ...profileDetails?.preference,
          hide_side_bar: status,
        },
      ],
      user_id: profileDetails?.entity_id || profileDetails?.id,
    };
    editUserPreferenceHandler(payload, {
      onSuccess() {},
    });
  };

  const SideBarToggleBar = (
    <div
      className={`border-r-[2px] relative w-[20px] flex-1 mr-4 h-full ${
        sideBarHover ? "bg-white" : ""
      } `}
    >
      <div className={"absolute top-10 right-[-12px]"}>
        <div
          onClick={() => {
            if (sideBarHover) {
              setSideBarHover(false);
            }
            setSideBar((e) => !e);
            onToggleSideBarHandler(showSideBar);
          }}
          className={
            "rounded-full p-1 shadow-2xl border-[1px] hover:border-none text-black bg-white hover:bg-blue-500 hover:text-white cursor-pointer"
          }
        >
          {showSideBar ? <LeftIcon /> : <RightIcon />}
        </div>
      </div>
    </div>
  );
  return (
    <div
      className={"grid h-screen  overflow-y-scroll hideScroll"}
      style={{
        gridTemplateColumns: isAuthenticated
          ? showSideBar
            ? "250px 1fr"
            : "40px 1fr"
          : "1fr",
      }}
    >
      {isAuthenticated && (
        <div
          onMouseEnter={() => {
            !showSideBar && setSideBarHover(true);
          }}
          onMouseLeave={() => {
            setSideBarHover(false);
          }}
          className={"h-full w-full flex   overflow-y-scroll hideScroll"}
        >
          {showSideBar && (
            <div className={"w-full overflow-y-scroll hideScroll"}>
              <SideNavComponent />
            </div>
          )}
          {sideBarHover ? (
            <div
              className={
                "fixed top-0 left-0 w-[250px]  flex h-screen overflow-y-scroll hideScroll  z-10"
              }
            >
              <div
                className={
                  "h-full w-full bg-white overflow-y-scroll hideScroll"
                }
              >
                <SideNavComponent />
              </div>
              {SideBarToggleBar}
            </div>
          ) : (
            SideBarToggleBar
          )}
        </div>
      )}

      {children}
    </div>
  );
}

export default Index;
