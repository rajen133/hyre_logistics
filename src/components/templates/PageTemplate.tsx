import React from "react";
import { getIconsHandler } from "utils";
import { AppIconType, QueryNames } from "interfaces";
import { useNavigate, useSearchParams } from "react-router-dom";

interface IProps {
  title?: string;
  breadcrumb?: { name: string; path?: string }[];
  haveActiveInactiveSwitch?: boolean;
  backLink?: string;
  titleRightButton?: React.ReactElement;
  children: React.ReactElement;
  showNav?: boolean;
  isMobileView?: boolean;
}
function PageTemplate({
  titleRightButton,
  title,
  haveActiveInactiveSwitch,
  showNav,
  children,
  backLink,
  breadcrumb,
  isMobileView,
}: IProps) {
  const navigate = useNavigate();
  const BackIcon = getIconsHandler(AppIconType.BACK);
  return (
    <div
      className={`flex flex-col h-full sm:pt-10 pt-5 sm:px-10 px-5 gap-5 ${isMobileView && "items-center"}`}
    >
      {title && (
        <div className={"flex items-center justify-between"}>
          <div className={"flex items-center gap-2 h-full"}>
            {backLink && (
              <div
                onClick={() => navigate(backLink)}
                className={"h-full cursor-pointer "}
              >
                <BackIcon className={"text-[25px] text-black"} />
              </div>
            )}
            <div>
              <div className={"flex items-center gap-1"}>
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
              <span className={"font-bold text-[20px]"}>{title}</span>
            </div>
          </div>
          <div className={"flex items-center gap-3 h-full"}>
            {haveActiveInactiveSwitch && <ActiveInactiveSwitchComponent />}
            {titleRightButton}
          </div>
        </div>
      )}
      <div className={` h-full overflow-y-scroll`}>{children}</div>
    </div>
  );
}

const ActiveInactiveSwitchComponent = () => {
  const [query, setQuery] = useSearchParams();

  const isInactive = query.get(QueryNames.INACTIVE) == "1";
  return (
    <div
      className={
        "flex items-center bg-gray-100 px-2 rounded-md cursor-pointer text-[0.9rem] h-[40px]"
      }
    >
      <div
        className={`${!isInactive ? "bg-white shadow-sm" : ""} px-2 py-1 rounded-md `}
        onClick={() => {
          query.set(QueryNames.INACTIVE, "0");
          setQuery(query);
        }}
      >
        Active
      </div>
      <div
        className={`${isInactive ? "bg-white shadow-sm" : ""} px-2 py-1 rounded-md `}
        onClick={() => {
          query.set(QueryNames.INACTIVE, "1");
          setQuery(query);
        }}
      >
        Inactive
      </div>
    </div>
  );
};

export default PageTemplate;
