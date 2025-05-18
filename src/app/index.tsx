import React, { Suspense, useEffect, useState } from "react";
import { Layout, MyLoader, PwaInstallPrompt } from "components";
import { AuthRoute } from "routes";
import "./index.css";
import "antd/dist/reset.css";
import AppContext from "context";
import Init from "./init";
const App = () => {
  return (
    <Suspense fallback={<MyLoader />}>
      <AppContext>
        <Init>
          {/*<PwaInstallPrompt />*/}
          <Layout>{AuthRoute()}</Layout>
        </Init>
      </AppContext>
    </Suspense>
  );
};

export default App;
