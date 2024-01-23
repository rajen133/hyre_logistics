import React from "react";
import { Route } from "react-router-dom";
import { ParamsStringEnum } from "interfaces";

import {
  EditBookPage,
  BookPage,
  EditRoomPage,
  RoomPage,
  EditRackPage,
  RackPage,
  EditLibrarySettingPage,
  ImportBookPage,
} from "./pages";
import ContextProvider from "./context";
import { AddBookQuantityModal } from "./modal";

function Index() {
  return (
    <Route path="/library" Component={ContextProvider}>
      <Route path={"setting"} element={<EditLibrarySettingPage />} />
      <Route path={"book"}>
        <Route path={"create"} element={<EditBookPage />} />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={<EditBookPage />}
        />
        <Route path={""} element={<BookPage />}>
          <Route path={"quantity"} element={<AddBookQuantityModal />} />
        </Route>
        <Route element={<ImportBookPage />} path={"import"} />
      </Route>
      <Route path={"room"}>
        <Route path={"create"} element={<EditRoomPage />} />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={<EditRoomPage />}
        />
        <Route path={""} element={<RoomPage />} />
      </Route>
      <Route path={"rack"}>
        <Route path={"create"} element={<EditRackPage />} />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={<EditRackPage />}
        />
        <Route path={""} element={<RackPage />} />
      </Route>
    </Route>
  );
}

export default Index;
