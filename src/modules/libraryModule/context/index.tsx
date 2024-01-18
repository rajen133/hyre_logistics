import React from "react";
import { Outlet } from "react-router-dom";

import RoomDataContextProvider, { RoomDataContext } from "./RoomDataContext";
import BookDataContextProvider, { BookDataContext } from "./BookDataContext";
import RackDataContextProvider, { RackDataContext } from "./RackDataContext";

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
