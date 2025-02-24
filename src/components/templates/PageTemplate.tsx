import React from "react";
import { getIconsHandler } from "utils";
import { AppIconType } from "interfaces";
import NavComponent from "./NavComponent";
import { useNavigate } from "react-router-dom";

interface IProps {
  title?: string;
  breadcrumb?: { name: string; path?: string }[];
  haveActiveInactiveSwitch?: boolean;
  backLink?: string;
  titleRightButton?: React.ReactElement;
  children: React.ReactElement;
  showNav?: boolean;
}
function PageTemplate({
  titleRightButton,
  title,
  haveActiveInactiveSwitch,
  showNav,
  children,
  backLink,
  breadcrumb,
}: IProps) {
  const navigate = useNavigate();
  const BackIcon = getIconsHandler(AppIconType.BACK);
  return (
    <div className={"flex flex-col gap-2"}>
      {title && (
        <div
          className={
            "flex items-center justify-between px-10 py-4 border-b h-full"
          }
        >
          <div className={"flex items-center gap-5 h-full"}>
            {backLink && (
              <div
                onClick={() => navigate(backLink)}
                className={
                  "h-full py-3 px-3 bg-gray-50 hover:bg-gray-200 rounded-md cursor-pointer "
                }
              >
                <BackIcon className={"text-[25px] text-primary"} />
              </div>
            )}
            <div>
              <div>
                {breadcrumb?.map((e, key) => {
                  return (
                    <div
                      onClick={() => e?.path && navigate(e?.path)}
                      className={`flex items-center text-[1rem] cursor-pointer text-gray-500 ${e?.path && "hover:text-blue-500"}`}
                      key={key}
                    >
                      <span>{e?.name} / </span>
                    </div>
                  );
                })}
              </div>
              <span className={"font-medium text-[1.3rem]"}>{title}</span>
            </div>
          </div>
          <div>{titleRightButton}</div>
        </div>
      )}
      <div className={"px-10 py-3"}>{children}</div>
      {showNav && <NavComponent />}
    </div>
  );
}

export default PageTemplate;
