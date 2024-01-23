import React from "react";
import GradeContextProvider, { GradeContext } from "./GradeContext";
import LevelDataContextProvider, { LevelContext } from "./LevelContext";
import { Outlet } from "react-router-dom";

export default function () {
  return (
    <GradeContextProvider>
      <LevelDataContextProvider>
        <Outlet />
      </LevelDataContextProvider>
    </GradeContextProvider>
  );
}
export { GradeContextProvider, GradeContext, LevelContext };
