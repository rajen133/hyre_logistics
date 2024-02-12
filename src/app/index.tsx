import React from "react";
import {
  AppContextProvider,
  OptionContextProvider,
  ConfirmContextProvider,
  DashboardContextProvider,
  PusherContextProvider,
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
              <Layout>
                <AuthRoutes />
                <AppStartup />
              </Layout>
            </DashboardContextProvider>
          </PusherContextProvider>
        </OptionContextProvider>
      </AppContextProvider>
    </ConfirmContextProvider>
  );
};

export default App;
