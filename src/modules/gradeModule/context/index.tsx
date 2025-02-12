import React from "react";

import GradeContextProvider, { GradeContext } from "./GradeContext";
import StreamContextProvider, { StreamContext } from "./StreamContext";
import LevelDataContextProvider, { LevelContext } from "./LevelContext";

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
