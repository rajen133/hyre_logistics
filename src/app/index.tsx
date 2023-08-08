import React from "react";
import { AppContextProvider, OptionContextProvider } from "../context";
import { AuthRoutes } from "../routes";
import Layout from "layout";
import "./index.css";
const App = () => {
  return (
    <AppContextProvider>
      <OptionContextProvider>
        <Layout>
          <AuthRoutes />
        </Layout>
      </OptionContextProvider>
    </AppContextProvider>
  );
};

export default App;
