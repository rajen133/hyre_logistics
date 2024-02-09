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

const App = () => {
  return (
    <ConfirmContextProvider>
      <AppContextProvider>
        <OptionContextProvider>
          <PusherContextProvider>
            <DashboardContextProvider>
              <Layout>
                <AuthRoutes />
              </Layout>
            </DashboardContextProvider>
          </PusherContextProvider>
        </OptionContextProvider>
      </AppContextProvider>
    </ConfirmContextProvider>
  );
};

export default App;
