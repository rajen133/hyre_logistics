import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./app";
import { ConfigProvider } from "antd";
import SentryErrorBoundary from "./app/SentryErrorBoundary";
import { QueryNames, UserType } from "interfaces";

const TRACKING_HOST = "track.hyre.com.np";

const normalizeTrackingEntryUrl = () => {
  if (typeof window === "undefined") return;
  if (window.location.hostname !== TRACKING_HOST || window.location.pathname !== "/") return;

  const nextQuery = new URLSearchParams(window.location.search);
  if (nextQuery.get(QueryNames.USER_TYPE) === UserType.INTERNATIONAL_CARGO_VENDOR) return;

  nextQuery.set(QueryNames.USER_TYPE, UserType.INTERNATIONAL_CARGO_VENDOR);
  window.location.replace(`${window.location.origin}/?${nextQuery.toString()}`);
};

const root = ReactDOM.createRoot(document.getElementById("root")!);
normalizeTrackingEntryUrl();
root.render(
  <BrowserRouter>
    <ConfigProvider>
      <SentryErrorBoundary>
        <App />
      </SentryErrorBoundary>
    </ConfigProvider>
  </BrowserRouter>
);
// trigger pipeline
