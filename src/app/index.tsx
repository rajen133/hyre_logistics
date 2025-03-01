import React, { Suspense } from "react";
import { AuthRoute } from "routes";
import "./index.css";
import { Layout } from "components";
import "antd/dist/reset.css";
import { AppContextProvider } from "context";
import Init from "./init";

const App = () => {
  return (
    <Suspense>
      <AppContextProvider>
        <Init>
          <Layout>{AuthRoute()}</Layout>
        </Init>
      </AppContextProvider>
    </Suspense>
  );
};

export default App;
