import React from "react";
import { Route } from "react-router-dom";
import {
  BusinessPermissionEnum,
  ParamsStringEnum,
  RoleTypeEnum,
} from "interfaces";

import {
  BookPage,
  EditBookPage,
  EditLibrarySettingPage,
  EditRackPage,
  EditRoomPage,
  ImportBookPage,
  IssueReturnBookPage,
  MyBookPage,
  RackPage,
  RoomPage,
  BookReportPage,
  BookDetailsPage,
  BarCodeGeneratorPage,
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
          <AuthWrapper
            business_permission={BusinessPermissionEnum.LIBRARY_SETTING}
          >
            <EditLibrarySettingPage />
          </AuthWrapper>
        }
      />
      <Route
        path={"book-report"}
        element={
          <AuthWrapper business_permission={BusinessPermissionEnum.BOOK_VIEW}>
            <BookReportPage />
          </AuthWrapper>
        }
      />
      <Route
        path={`my-books`}
        element={
          <AuthWrapper
            onlyFor={[
              RoleTypeEnum.STUDENT,
              RoleTypeEnum.OTHER_STAFF,
              RoleTypeEnum.OTHER_STAFF,
            ]}
          >
            <MyBookPage />
          </AuthWrapper>
        }
      />

      <Route path={"book"}>
        <Route
          path={"issue-return"}
          element={
            <AuthWrapper business_permission={BusinessPermissionEnum.BOOK_VIEW}>
              <IssueReturnBookPage />
            </AuthWrapper>
          }
        />
        <Route
          path={"generate-barcode"}
          element={
            <AuthWrapper business_permission={BusinessPermissionEnum.BOOK_VIEW}>
              <BarCodeGeneratorPage />
            </AuthWrapper>
          }
        />
        <Route
          path={"create"}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.BOOK_CREATE}
            >
              <EditBookPage />
            </AuthWrapper>
          }
        />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.BOOK_UPDATE}
            >
              <EditBookPage />
            </AuthWrapper>
          }
        />
        <Route
          path={`details/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper business_permission={BusinessPermissionEnum.BOOK_VIEW}>
              <BookDetailsPage />
            </AuthWrapper>
          }
        />
        <Route path={""} element={<BookPage />}>
          <Route
            path={"quantity"}
            element={
              <AuthWrapper
                business_permission={BusinessPermissionEnum.BOOK_UPDATE}
              >
                <AddBookQuantityModal />
              </AuthWrapper>
            }
          />
        </Route>
        <Route
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.BOOK_IMPORT}
            >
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
            <AuthWrapper
              business_permission={BusinessPermissionEnum.ROOM_CREATE}
            >
              <EditRoomPage />
            </AuthWrapper>
          }
        />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.ROOM_UPDATE}
            >
              <EditRoomPage />
            </AuthWrapper>
          }
        />
        <Route
          path={""}
          element={
            <AuthWrapper business_permission={BusinessPermissionEnum.ROOM_VIEW}>
              <RoomPage />
            </AuthWrapper>
          }
        />
      </Route>
      <Route path={"rack"}>
        <Route
          path={"create"}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.RACK_CREATE}
            >
              <EditRackPage />
            </AuthWrapper>
          }
        />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={
            <AuthWrapper
              business_permission={BusinessPermissionEnum.RACK_UPDATE}
            >
              <EditRackPage />
            </AuthWrapper>
          }
        />
        <Route
          path={""}
          element={
            <AuthWrapper business_permission={BusinessPermissionEnum.RACK_VIEW}>
              <RackPage />
            </AuthWrapper>
          }
        />
      </Route>
    </Route>
  );
}

export default Index;
