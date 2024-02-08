import React from "react";
import { Route } from "react-router-dom";
import { ParamsStringEnum, PermissionEnum } from "interfaces";

import {
  BookPage,
  EditBookPage,
  EditLibrarySettingPage,
  EditRackPage,
  EditRoomPage,
  ImportBookPage,
  IssueReturnBookPage,
  RackPage,
  RoomPage,
} from "./pages";
import ContextProvider from "./context";
import { AddBookQuantityModal } from "./modal";
import { AuthWrapper } from "components";

function Index() {
  return (
    <Route path="/library" Component={ContextProvider}>
      <Route
        path={"setting"}
        element={
          <AuthWrapper permission={PermissionEnum.LIBRARY_SETTING}>
            <EditLibrarySettingPage />
          </AuthWrapper>
        }
      />
      <Route path={"book"}>
        <Route
          path={"issue-return"}
          element={
            <AuthWrapper permission={PermissionEnum.BOOK_VIEW}>
              <IssueReturnBookPage />
            </AuthWrapper>
          }
        />
        <Route
          path={"create"}
          element={
            <AuthWrapper permission={PermissionEnum.BOOK_CREATE}>
              <EditBookPage />
            </AuthWrapper>
          }
        />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper permission={PermissionEnum.BOOK_UPDATE}>
              <EditBookPage />
            </AuthWrapper>
          }
        />
        <Route path={""} element={<BookPage />}>
          <Route
            path={"quantity"}
            element={
              <AuthWrapper permission={PermissionEnum.BOOK_UPDATE}>
                <AddBookQuantityModal />
              </AuthWrapper>
            }
          />
        </Route>
        <Route
          element={
            <AuthWrapper permission={PermissionEnum.BOOK_IMPORT}>
              <ImportBookPage />
            </AuthWrapper>
          }
          path={"import"}
        />
      </Route>
      <Route path={"room"}>
        <Route
          path={"create"}
          element={
            <AuthWrapper permission={PermissionEnum.ROOM_CREATE}>
              <EditRoomPage />
            </AuthWrapper>
          }
        />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper permission={PermissionEnum.ROOM_UPDATE}>
              <EditRoomPage />
            </AuthWrapper>
          }
        />
        <Route
          path={""}
          element={
            <AuthWrapper permission={PermissionEnum.ROOM_VIEW}>
              <RoomPage />
            </AuthWrapper>
          }
        />
      </Route>
      <Route path={"rack"}>
        <Route
          path={"create"}
          element={
            <AuthWrapper permission={PermissionEnum.RACK_CREATE}>
              <EditRackPage />
            </AuthWrapper>
          }
        />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper permission={PermissionEnum.RACK_UPDATE}>
              <EditRackPage />
            </AuthWrapper>
          }
        />
        <Route
          path={""}
          element={
            <AuthWrapper permission={PermissionEnum.RACK_VIEW}>
              <RackPage />
            </AuthWrapper>
          }
        />
      </Route>
    </Route>
  );
}

export default Index;
