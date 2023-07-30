import React, { useContext } from "react";
import { AppContext } from "../context";
import { SideNavComponent } from "./component";
function Index({ children }) {
  const {
    state: { isAuthenticated },
  } = useContext(AppContext);
  return (
    <div
      className={"grid h-screen gap-5"}
      style={{
        gridTemplateColumns: isAuthenticated ? "250px 1fr" : "1fr",
      }}
    >
      {isAuthenticated && <SideNavComponent />}
      <div className={""}>{children}</div>
    </div>
  );
}

export default Index;
