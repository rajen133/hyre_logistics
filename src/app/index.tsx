import React from "react";
import { AppContextProvider } from "../context";
import { AuthRoutes } from "../routes";
import "./index.css";
const App = () => {
  return (
    <AppContextProvider>
      <AuthRoutes />
    </AppContextProvider>
  );
};

export default App;
