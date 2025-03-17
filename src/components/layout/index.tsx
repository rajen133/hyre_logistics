import React from "react";
import NavComponent from "./NavComponent";
import { useAppContext } from "context";
import { useScreenSize } from "hooks";

function Index({ children }) {
  const { isAuthenticated } = useAppContext();
  const {
    size: { height },
  } = useScreenSize();
  return (
    <div
      style={{
        height: `${height}px`,
      }}
      className={`w-screen overflow-y-scroll grid ${isAuthenticated ? " sm:grid-cols-[240px_auto] sm:grid-rows-1 grid-rows-[auto_80px] col" : ""}  bg-bgPrimary`}
    >
      {isAuthenticated && <NavComponent />}
      <div className={"h-full overflow-y-scroll sm:order-last order-first"}>
        {children}
      </div>
    </div>
  );
}

export default Index;
