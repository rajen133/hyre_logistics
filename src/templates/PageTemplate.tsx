import React, { useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { AppContext } from "context";
import { getIconHelper } from "utils";
import { usePageQueryHook } from "hooks";
import { IconTypeEnum } from "interfaces";

import { PageTemplateInterface } from "./template.interface";
import { TopNavComponent } from "./component";

function PageTemplate({
  children,
  title,
  breadcrumb,
  isFloatingLogButton,
  transparentBg,
  haveBackPath,
  hideProfileDetails,
}: PageTemplateInterface) {
  const navigate = useNavigate();
  const {
    state: { isAuthenticated, havePageError, pageErrorMessage },
    handlers,
  } = useContext(AppContext);
  const { return_url } = usePageQueryHook();
  const LeftArrow = getIconHelper(IconTypeEnum.LEFT_ARROW);
  useEffect(() => {
    return () => {
      if (typeof handlers?.setPageErrorHandler === "function") {
        handlers?.setPageErrorHandler(false, undefined);
      }
    };
  }, []);
  const onBackHandler = () => {
    if (return_url) {
      navigate(return_url);
    } else {
      navigate(haveBackPath?.path);
    }
  };

  return (
    <div
      className={`grid overflow-y-scroll hideScroll ${
        hideProfileDetails ? "" : "px-5"
      } `}
      style={{
        gridTemplateRows: isAuthenticated ? "auto 1fr" : "1fr",
      }}
    >
      <div>
        {isAuthenticated && (
          <TopNavComponent
            hideProfileDetails={hideProfileDetails}
            title={title}
            breadcrumb={breadcrumb}
          />
        )}
        {haveBackPath && (
          <div className={"flex items-start"}>
            <div
              onClick={onBackHandler}
              className={
                "flex items-center gap-1 cursor-pointer hover:bg-gray-100 p-1 px-2 text-[14px] rounded-md"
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
          !transparentBg || !hideProfileDetails ? "bg-white  p-5" : " py-2"
        } rounded-md  overflow-x-scroll `}
      >
        {havePageError ? (
          <div className={"flex flex-col gap-2 text-center mt-10 "}>
            <span className={"text-[25px] font-displaySemiBold"}>
              Page Error
            </span>
            <span className={"text-[14px] text-gray-500"}>
              {pageErrorMessage}
            </span>
          </div>
        ) : (
          children
        )}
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
