import React, { lazy } from "react";
import { Outlet } from "react-router-dom";

const RoomDataContextProvider = lazy(() => import("./RoomDataContext"));
const BookDataContextProvider = lazy(() => import("./BookDataContext"));
const RackDataContextProvider = lazy(() => import("./RackDataContext"));

import { RoomDataContext } from "./RoomDataContext";
import { BookDataContext } from "./BookDataContext";
import { RackDataContext } from "./RackDataContext";

function ContextProvider() {
  return (
    <BookDataContextProvider>
      <RoomDataContextProvider>
        <RackDataContextProvider>
          <Outlet />
        </RackDataContextProvider>
      </RoomDataContextProvider>
    </BookDataContextProvider>
  );
}
export default ContextProvider;
export {
  RoomDataContextProvider,
  BookDataContextProvider,
  RackDataContextProvider,
  RackDataContext,
  RoomDataContext,
  BookDataContext,
};
