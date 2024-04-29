import React, { lazy } from "react";
const GradeContextProvider = lazy(() => import("./GradeContext"));
const StreamContextProvider = lazy(() => import("./StreamContext"));
const LevelDataContextProvider = lazy(() => import("./LevelContext"));

import { GradeContext } from "./GradeContext";
import { StreamContext } from "./StreamContext";
import { LevelContext } from "./LevelContext";
import { Outlet } from "react-router-dom";

export default function () {
  return (
    <GradeContextProvider>
      <LevelDataContextProvider>
        <StreamContextProvider>
          <Outlet />
        </StreamContextProvider>
      </LevelDataContextProvider>
    </GradeContextProvider>
  );
}
export { GradeContextProvider, GradeContext, LevelContext, StreamContext };
