import React, { useContext } from "react";
import { PageTemplateInterface } from "./template.interface";
import { TopNavComponent } from "./component";
import { AppContext } from "../context";
function PageTemplate({
  children,
  title,
  breadcrumb,
  isFloatingLogButton,
  transparentBg,
}: PageTemplateInterface) {
  const {
    state: { isAuthenticated },
  } = useContext(AppContext);
  return (
    <div
      className={"grid  px-5"}
      style={{
        gridTemplateRows: isAuthenticated ? "auto 1fr" : "1fr",
      }}
    >
      {isAuthenticated && (
        <TopNavComponent title={title} breadcrumb={breadcrumb} />
      )}
      <div className={`${!transparentBg && "bg-white "} rounded-md p-5`}>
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
