import React, { useContext } from "react";
import { PageTemplateInterface } from "./template.interface";
import { TopNavComponent } from "./component";
import { AppContext } from "../context";
import getIconsHandler from "../utils/getIconsHandler";
import { IconTypeEnum } from "../interfaces";
import { useNavigate } from "react-router-dom";
import { UnAuthorizeCard } from "../components";
import { useAuthorizationHook } from "../hooks";

function PageTemplate({
  children,
  title,
  breadcrumb,
  isFloatingLogButton,
  transparentBg,
  haveBackPath,
  permission,
}: PageTemplateInterface) {
  const navigate = useNavigate();
  const {
    state: { isAuthenticated },
  } = useContext(AppContext);
  const LeftArrow = getIconsHandler(IconTypeEnum.LEFT_ARROW);

  return (
    <div
      className={"grid overflow-y-scroll hideScroll px-5"}
      style={{
        gridTemplateRows: isAuthenticated ? "auto 1fr" : "1fr",
      }}
    >
      <div>
        {isAuthenticated && (
          <TopNavComponent title={title} breadcrumb={breadcrumb} />
        )}
        {haveBackPath && (
          <div className={"flex items-start"}>
            <div
              onClick={() => navigate(haveBackPath?.path)}
              className={
                "flex items-center gap-1 cursor-pointer hover:bg-gray-100 p-1 px-2 mb-2 text-[14px] rounded-md"
              }
            >
              <LeftArrow className={"text-[22px]"} />{" "}
              <span>{haveBackPath?.name}</span>
            </div>
          </div>
        )}
      </div>
      <div
        className={`${
          !transparentBg ? "bg-white  p-5" : " py-2"
        } rounded-md  overflow-x-scroll `}
      >
        {children}
      </div>
      {isFloatingLogButton && (
        <div
          data-testid={"changeLog-button-float"}
          className={
            "fixed flex items-center justify-center bottom-20 right-10 rounded-full bg-blue-600   shadow-xl text-[14px] px-4 py-2 text-white text-center font-bold cursor-pointer"
          }
        >
          Change Logs
        </div>
      )}
    </div>
  );
}

export default PageTemplate;
