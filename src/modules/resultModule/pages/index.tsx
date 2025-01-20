import { lazy } from "react";

const MarksheetPage = lazy(() => import("./MarksheetPage"));
const EditResultPage = lazy(() => import("./EditResultPage"));
const ResultPublishPage = lazy(() => import("./ResultPublishPage"));
const LedgerPage = lazy(() => import("./LedgerPage"));
const ImportResultPage = lazy(() => import("./ImportResultPage"));

const RankPage = lazy(() => import("./RankPage"));

export {
  RankPage,
  EditResultPage,
  ImportResultPage,
  MarksheetPage,
  ResultPublishPage,
  LedgerPage,
};
