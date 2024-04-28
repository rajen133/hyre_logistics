import React, { Suspense } from "react";
import {
  AppContextProvider,
  OptionContextProvider,
  ConfirmContextProvider,
  DashboardContextProvider,
  PusherContextProvider,
  NotificationContextProvider,
} from "../context";
import { AuthRoutes } from "../routes";
import Layout from "layout";
import "./index.css";
import AppStartup from "./AppStartup";
import { Loader } from "components";
const App = () => {
  return (
    <Suspense fallback={<Loader />}>
      <ConfirmContextProvider>
        <AppContextProvider>
          <OptionContextProvider>
            <PusherContextProvider>
              <DashboardContextProvider>
                <NotificationContextProvider>
                  <Layout>
                    <Suspense fallback={<Loader />}>
                      <AuthRoutes />
                      <AppStartup />
                    </Suspense>
                  </Layout>
                </NotificationContextProvider>
              </DashboardContextProvider>
            </PusherContextProvider>
          </OptionContextProvider>
        </AppContextProvider>
      </ConfirmContextProvider>
    </Suspense>
  );
};

export default App;
