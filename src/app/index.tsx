import React from "react";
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
const App = () => {
  return (
    <ConfirmContextProvider>
      <AppContextProvider>
        <OptionContextProvider>
          <PusherContextProvider>
            <DashboardContextProvider>
              <NotificationContextProvider>
                <Layout>
                  <AuthRoutes />
                  <AppStartup />
                </Layout>
              </NotificationContextProvider>
            </DashboardContextProvider>
          </PusherContextProvider>
        </OptionContextProvider>
      </AppContextProvider>
    </ConfirmContextProvider>
  );
};

export default App;
