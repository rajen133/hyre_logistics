import React, { createContext } from "react";

import { Outlet } from "react-router-dom";

export const DataContext = createContext({});

export default function DataContextProvider() {
  let contextValue = {};
  return (
    <DataContext.Provider value={contextValue}>
      <Outlet />
    </DataContext.Provider>
  );
}
