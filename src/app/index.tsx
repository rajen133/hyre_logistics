import React, { Suspense, useEffect, useState } from "react";
import { Layout, MyLoader, NoInternetPage } from "components";
import { AuthRoute } from "routes";
import "./index.css";
import "antd/dist/reset.css";
import AppContext from "context";
import Init from "./init";
import { PageTitleManager } from "../components/templates/PageTitleManager";
import { initializePWAInstallPromptListener } from "../hooks/usePWAInstallPrompt";
import AnalyticsBootstrap from "./AnalyticsBootstrap";

const getInitialOnlineState = () => {
  if (typeof window === "undefined") return true;
  return navigator.onLine;
};

const useOnlineStatus = () => {
  const [isOnline, setIsOnline] = useState<boolean>(getInitialOnlineState);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);

    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);

    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);

  return isOnline;
};

const App = () => {
  const isOnline = useOnlineStatus();

  useEffect(() => {
    initializePWAInstallPromptListener();
  }, []);

  if (!isOnline) {
    return <NoInternetPage />;
  }

  return (
    <Suspense fallback={<MyLoader />}>
      <AppContext>
        <Init>
          <AnalyticsBootstrap />
          <Layout>
            <PageTitleManager />
            {AuthRoute()}
          </Layout>
        </Init>
      </AppContext>
    </Suspense>
  );
};

export default App;
