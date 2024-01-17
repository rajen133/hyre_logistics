import React from "react";
import { Outlet } from "react-router-dom";

import RoomDataContextProvider, { RoomDataContext } from "./RoomDataContext";
import BookDataContextProvider, { BookDataContext } from "./BookDataContext";

function ContextProvider() {
  return (
    <BookDataContextProvider>
      <RoomDataContextProvider>
        <Outlet />
      </RoomDataContextProvider>
    </BookDataContextProvider>
  );
}
export default ContextProvider;
export {
  RoomDataContextProvider,
  BookDataContextProvider,
  RoomDataContext,
  BookDataContext,
};
