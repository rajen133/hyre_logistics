import React from "react";

import { NavLink, useLocation } from "react-router-dom";

import queryString from "query-string";

interface TabComponentInterface {
  tabs: {
    title: string;
    pathName: string;
    count?: number;
  }[];
  control?: "url" | "state";
  stateControl?: {
    activeTab: string;
    setActiveTabHandler(name: string): any;
  };
}
function TabComponent({
  tabs,
  stateControl,
  control = "url",
}: TabComponentInterface) {
  const location = useLocation();
  const currentQuery = queryString.parse(location?.search);
  return (
    <>
      <div className={"flex flex-col gap-5"}>
        {/*title*/}
        <div
          className={
            "flex items-center border-b-[1px]  border-gray-200 w-full overflow-x-scroll hideScroll cursor-pointer select-none"
          }
        >
          {tabs
            ?.filter((e) => e)
            ?.map((e, key) => {
              if (control === "url") {
                return (
                  <NavLink
                    end
                    key={key}
                    id={e?.pathName}
                    to={{
                      pathname: e?.pathName,
                      search: queryString.stringify(currentQuery),
                    }}
                    className={({ isActive }) => {
                      return ` text-center whitespace-nowrap text-[16px]  px-5 py-2 ${
                        isActive
                          ? "text-blue-500 border-b-[3px] border-blue-500"
                          : "text-black"
                      }`;
                    }}
                  >
                    {e?.title}
                  </NavLink>
                );
              } else {
                let isActive = stateControl?.activeTab == e?.pathName;
                return (
                  <div
                    key={key}
                    id={e?.pathName}
                    onClick={() =>
                      stateControl.setActiveTabHandler(e?.pathName)
                    }
                    className={`flex items-center gap-4 text-center whitespace-nowrap text-[16px]  px-5 py-2 ${
                      isActive
                        ? "text-blue-500 border-b-[3px] border-blue-500"
                        : "text-black"
                    }`}
                  >
                    {e?.title}
                    {typeof e?.count === "number" && (
                      <div
                        className={
                          "flex items-center justify-center h-[30px] w-[30px] text-[12px] bg-gray-50 text-black rounded-full font-displaySemiBold"
                        }
                      >
                        {e?.count}
                      </div>
                    )}
                  </div>
                );
              }
            })}
        </div>
      </div>
    </>
  );
}

export default TabComponent;
