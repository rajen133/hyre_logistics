import React from "react";
import {
  AppContextProvider,
  OptionContextProvider,
  ConfirmContextProvider,
  DashboardContextProvider,
} from "../context";
import { AuthRoutes } from "../routes";
import Layout from "layout";
import "./index.css";

const App = () => {
  return (
    <ConfirmContextProvider>
      <AppContextProvider>
        <OptionContextProvider>
          <DashboardContextProvider>
            <Layout>
              <AuthRoutes />
            </Layout>
          </DashboardContextProvider>
        </OptionContextProvider>
      </AppContextProvider>
    </ConfirmContextProvider>
  );
};

export default App;
