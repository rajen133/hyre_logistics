import React from "react";
import { Route } from "react-router-dom";
import { ParamsStringEnum } from "interfaces";

import { EditBookPage, BookPage, EditRoomPage, RoomPage } from "./pages";
import ContextProvider from "./context";
function Index() {
  return (
    <Route path="/library" Component={ContextProvider}>
      <Route path={"book"}>
        <Route path={"create"} element={<EditBookPage />} />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={<EditBookPage />}
        />
        <Route path={""} element={<BookPage />} />
      </Route>{" "}
      <Route path={"room"}>
        <Route path={"create"} element={<EditRoomPage />} />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={<EditRoomPage />}
        />
        <Route path={""} element={<RoomPage />} />
      </Route>
    </Route>
  );
}

export default Index;
