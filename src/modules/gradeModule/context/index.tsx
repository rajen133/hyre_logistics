import React from "react";

import GradeContextProvider, { GradeContext } from "./GradeContext";
import StreamContextProvider, { StreamContext } from "./StreamContext";
import LevelDataContextProvider, { LevelContext } from "./LevelContext";
import RoutineContextProvider, { RoutineContext } from "./RoutineContext";

import { Outlet } from "react-router-dom";

export default function () {
  return (
    <GradeContextProvider>
      <LevelDataContextProvider>
        <StreamContextProvider>
          <RoutineContextProvider>
            <Outlet />
          </RoutineContextProvider>
        </StreamContextProvider>
      </LevelDataContextProvider>
    </GradeContextProvider>
  );
}
export {
  GradeContextProvider,
  GradeContext,
  LevelContext,
  StreamContext,
  RoutineContext,
};
