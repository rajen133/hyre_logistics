import React from "react";
import { AppContextProvider } from "../context";
import { AuthRoutes } from "../routes";
import Layout from "layout";
import "./index.css";
const App = () => {
  return (
    <AppContextProvider>
      <Layout>
        <AuthRoutes />
      </Layout>
    </AppContextProvider>
  );
};

export default App;
