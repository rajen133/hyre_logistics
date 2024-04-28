import { lazy } from "react";

const MarksheetPage = lazy(() => import("./MarksheetPage"));
const EditResultPage = lazy(() => import("./EditResultPage"));
const ResultPublishPage = lazy(() => import("./ResultPublishPage"));
const LedgerPage = lazy(() => import("./LedgerPage"));
const ImportResultPage = lazy(() => import("./ImportResultPage"));

export {
  EditResultPage,
  ImportResultPage,
  MarksheetPage,
  ResultPublishPage,
  LedgerPage,
};
