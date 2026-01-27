import React, { Suspense, useEffect, useState } from "react";
import { Layout, MyLoader, PwaInstallPrompt } from "components";
import { AuthRoute } from "routes";
import "./index.css";
import "antd/dist/reset.css";
import AppContext from "context";
import Init from "./init";
import { PageTitleManager } from "../components/templates/PageTitleManager";
const App = () => {
  return (
    <Suspense fallback={<MyLoader />}>
      <AppContext>
        <Init>
          {/*<PwaInstallPrompt />*/}
          <Layout>
            <PageTitleManager />
            {AuthRoute()}
          </Layout>
        </Init>
      </AppContext>
    </Suspense>
  );
};

export default App;
