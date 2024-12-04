import React, { Suspense } from "react";
import {
  AppContextProvider,
  OptionContextProvider,
  ConfirmContextProvider,
  DashboardContextProvider,
  PusherContextProvider,
  NotificationContextProvider,
  StudentLeaveRequestContextProvider,
} from "context";
import { AuthRoutes } from "routes";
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
                <StudentLeaveRequestContextProvider>
                  <NotificationContextProvider>
                    <Layout>
                      <Suspense fallback={<Loader />}>
                        <AuthRoutes />
                        <AppStartup />
                      </Suspense>
                    </Layout>
                  </NotificationContextProvider>
                </StudentLeaveRequestContextProvider>
              </DashboardContextProvider>
            </PusherContextProvider>
          </OptionContextProvider>
        </AppContextProvider>
      </ConfirmContextProvider>
    </Suspense>
  );
};

export default App;
