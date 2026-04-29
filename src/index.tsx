import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./app";
import { ConfigProvider } from "antd";
import SentryErrorBoundary from "./app/SentryErrorBoundary";

const root = ReactDOM.createRoot(document.getElementById("root")!);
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
