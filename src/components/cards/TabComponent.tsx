import React from "react";

import { NavLink, useLocation } from "react-router-dom";

import queryString from "query-string";

interface TabComponentInterface {
  tabs: {
    title: string;
    pathName: string;
  }[];
  control?: "url" | "state";
  stateControl?: {
    activeTab: string;
    setActiveTabHandler(name: string);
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
            " flex items-center pb-2 border-b-2 border-gray-200 w-full overflow-x-scroll hideScroll cursor-pointer select-none"
          }
        >
          {tabs?.map((e, key) => {
            if (control === "url") {
              return (
                <NavLink
                  end
                  key={key}
                  id={e?.pathName}
                  to={{
                    pathname: `${e?.pathName}`,
                    search: queryString.stringify(currentQuery),
                  }}
                  className={({ isActive }) => {
                    return ` text-center whitespace-nowrap   px-5 py-2 ${
                      isActive
                        ? "text-primary bg-gray-50 rounded-md font-displaySemiBold "
                        : "text-black"
                    }`;
                  }}
                >
                  {e?.title}
                </NavLink>
              );
            } else {
              let isActive = stateControl?.activeTab === e?.pathName;
              return (
                <div
                  key={key}
                  id={e?.pathName}
                  onClick={() => stateControl.setActiveTabHandler(e?.pathName)}
                  className={`text-center whitespace-nowrap    px-5 py-2 ${
                    isActive
                      ? "text-primary bg-gray-50 rounded-md font-displaySemiBold"
                      : "text-black"
                  }`}
                >
                  {e?.title}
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
