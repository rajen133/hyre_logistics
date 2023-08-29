import React from "react";
import {
  AppContextProvider,
  OptionContextProvider,
  ConfirmContextProvider,
} from "../context";
import { AuthRoutes } from "../routes";
import Layout from "layout";
import "./index.css";

const App = () => {
  return (
    <ConfirmContextProvider>
      <OptionContextProvider>
        <AppContextProvider>
          <Layout>
            <AuthRoutes />
          </Layout>
        </AppContextProvider>
      </OptionContextProvider>
    </ConfirmContextProvider>
  );
};

export default App;
