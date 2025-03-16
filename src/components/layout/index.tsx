import React from "react";
import NavComponent from "./NavComponent";
import { useAppContext } from "context";

function Index({ children }) {
  const { isAuthenticated } = useAppContext();
  return (
    <div
      className={`h-screen w-screen overflow-y-scroll grid ${isAuthenticated ? " sm:grid-cols-[240px_auto] sm:grid-rows-1 grid-rows-[auto_80px] col" : ""}  bg-bgPrimary`}
    >
      {isAuthenticated && <NavComponent />}
      <div className={"h-full overflow-y-scroll sm:order-last order-first"}>
        {children}
      </div>
    </div>
  );
}

export default Index;
