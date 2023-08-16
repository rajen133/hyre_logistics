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
      <AppContextProvider>
        <OptionContextProvider>
          <Layout>
            <AuthRoutes />
          </Layout>
        </OptionContextProvider>
      </AppContextProvider>
    </ConfirmContextProvider>
  );
};

export default App;
