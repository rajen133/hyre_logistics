import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./app";
import { ConfigProvider } from "antd";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement,
);
root.render(
  <BrowserRouter>
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#1677ff", // button background
          colorTextLightSolid: "#000", // OK button text color
        },
      }}
    >
      <App />
    </ConfigProvider>
  </BrowserRouter>,
);
