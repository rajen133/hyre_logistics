import React, { Suspense } from "react";
import { Layout } from "components";
import { AuthRoute } from "routes";
import "./index.css";
import "antd/dist/reset.css";
import { AppContextProvider, OptionContextProvider } from "context";
import Init from "./init";

const App = () => {
  return (
    <Suspense>
      <AppContextProvider>
        <OptionContextProvider>
          <Init>
            <Layout>{AuthRoute()}</Layout>
          </Init>
        </OptionContextProvider>
      </AppContextProvider>
    </Suspense>
  );
};

export default App;
