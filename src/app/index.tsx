import React, { Suspense } from "react";
import { Layout, MyLoader } from "components";
import { AuthRoute } from "routes";
import "./index.css";
import "antd/dist/reset.css";
import {
  AppContextProvider,
  ConsigneeContextProvider,
  OptionContextProvider,
} from "context";
import Init from "./init";

const App = () => {
  return (
    <Suspense fallback={<MyLoader />}>
      <AppContextProvider>
        <OptionContextProvider>
          <ConsigneeContextProvider>
            <Init>
              <Layout>{AuthRoute()}</Layout>
            </Init>
          </ConsigneeContextProvider>
        </OptionContextProvider>
      </AppContextProvider>
    </Suspense>
  );
};

export default App;
