import React from "react";
import { getIconsHandler } from "utils";
import { AppIconType, QueryNames } from "interfaces";
import { useNavigate, useSearchParams } from "react-router-dom";

interface IProps {
  title?: any;
  breadcrumb?: { name: string; path?: string }[];
  haveActiveInactiveSwitch?: boolean;
  backLink?: string;
  titleInlineChildren?: React.ReactNode;
  titleRightChildren?: React.ReactElement;
  inlineRightChildren?: React.ReactElement;
  titleExtra?: React.ReactElement;
  children: React.ReactNode;
  showNav?: boolean;
  isMobileView?: boolean;
  transparentPage?: boolean;
  contentScrollable?: boolean;
}
function PageTemplate({
  titleInlineChildren,
  titleRightChildren,
  inlineRightChildren,
  titleExtra,
  title,
  haveActiveInactiveSwitch,
  children,
  backLink,
  transparentPage,
  breadcrumb,
  contentScrollable = true,
}: IProps) {
  const navigate = useNavigate();
  const BackIcon = getIconsHandler(AppIconType.BACK);
  return (
    <div
      className={`flex flex-col h-full min-h-0 pt-5 px-5 gap-5 overflow-hidden ${
        transparentPage ? "bg-transparent" : "bg-white"
      } rounded-3xl`}
    >
      {(title || backLink) && (
        <div className="flex flex-col gap-3 select-none">
          {breadcrumb?.length ? (
            <div className="flex flex-wrap items-center gap-2 text-sm text-[#667085]">
              {breadcrumb.map((item, index) => (
                <React.Fragment key={`${item.name}-${index}`}>
                  {item.path ? (
                    <button
                      type="button"
                      onClick={() => navigate(item.path as string)}
                      className="hover:text-[#101828]"
                    >
                      {item.name}
                    </button>
                  ) : (
                    <span className="text-[#101828]">{item.name}</span>
                  )}
                  {index < breadcrumb.length - 1 ? <span>/</span> : null}
                </React.Fragment>
              ))}
            </div>
          ) : null}
          {/* ROW 1 */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              {backLink && (
                <div
                  onClick={() => navigate(backLink)}
                  className="cursor-pointer hover:bg-gray-100 p-1 rounded-full"
                >
                  <BackIcon className="text-[25px] text-black" />
                </div>
              )}
              <span className="font-bold text-[20px]">{title}</span>
            </div>
            {inlineRightChildren}
          </div>

          {/* ROW 2 */}
          {(titleInlineChildren ||
            titleExtra ||
            titleRightChildren ||
            haveActiveInactiveSwitch) && (
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="flex min-w-0 flex-1 flex-col gap-3">
                {titleInlineChildren && <div className="min-w-0">{titleInlineChildren}</div>}
                {titleExtra && (
                  <div className="flex min-w-0 items-center gap-4 overflow-x-auto hide-scrollbar">
                    {titleExtra}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 md:flex-none md:justify-end">
                {haveActiveInactiveSwitch && <ActiveInactiveSwitchComponent />}
                {titleRightChildren}
              </div>
            </div>
          )}
        </div>
      )}
      <div
        className={`h-full min-h-0 ${
          contentScrollable ? "overflow-y-auto sm:pb-0 pb-2 hide-scrollbar" : "overflow-hidden"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

const ActiveInactiveSwitchComponent = () => {
  const [query, setQuery] = useSearchParams();

  const isInactive = query.get(QueryNames.INACTIVE) == "1";
  const updateStatusQuery = (inactiveValue: "0" | "1") => {
    const next = new URLSearchParams(query);
    next.set(QueryNames.INACTIVE, inactiveValue);
    Array.from(next.keys()).forEach((key) => {
      if (key === QueryNames.PAGE || key.endsWith("Page")) {
        next.set(key, "1");
      }
    });
    setQuery(next);
  };
  return (
    <div
      className={
        "flex items-center bg-gray-100 px-2 rounded-md cursor-pointer text-[0.9rem] h-[35px]"
      }
    >
      <div
        className={`${!isInactive ? "bg-white shadow-sm" : ""} px-2 py-1 rounded-md `}
        onClick={() => {
          updateStatusQuery("0");
        }}
      >
        Active
      </div>
      <div
        className={`${isInactive ? "bg-white shadow-sm" : ""} px-2 py-1 rounded-md `}
        onClick={() => {
          updateStatusQuery("1");
        }}
      >
        Inactive
      </div>
    </div>
  );
};

export default PageTemplate;
