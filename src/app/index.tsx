import React, { Suspense } from "react";
import { AuthRoute } from "routes";
import "./index.css";
import { Layout } from "components";
import "antd/dist/reset.css";

const App = () => {
  return (
    <Suspense>
      <Layout>{AuthRoute()}</Layout>
    </Suspense>
  );
};

export default App;
