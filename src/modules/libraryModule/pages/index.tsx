import { lazy } from "react";

const BookPage = lazy(() => import("./BookPage"));
const RoomPage = lazy(() => import("./RoomPage"));
const RackPage = lazy(() => import("./RackPage"));
const EditBookPage = lazy(() => import("./EditBookPage"));
const EditRoomPage = lazy(() => import("./EditRoomPage"));
const EditRackPage = lazy(() => import("./EditRackPage"));
const ImportBookPage = lazy(() => import("./ImportBookPage"));
const IssueReturnBookPage = lazy(() => import("./IssueReturnBookPage"));
const EditLibrarySettingPage = lazy(() => import("./EditLibrarySettingPage"));
const MyBookPage = lazy(() => import("./MyBookPage"));
const BookReportPage = lazy(() => import("./BookReportPage"));
const BarCodeGeneratorPage = lazy(() => import("./BarCodeGeneratorPage"));
const BookDetailsPage = lazy(() => import("./BookDetailsPage"));

export {
  BookPage,
  RoomPage,
  RackPage,
  MyBookPage,
  EditBookPage,
  EditRoomPage,
  BookDetailsPage,
  EditRackPage,
  EditLibrarySettingPage,
  IssueReturnBookPage,
  ImportBookPage,
  BookReportPage,
  BarCodeGeneratorPage,
};
