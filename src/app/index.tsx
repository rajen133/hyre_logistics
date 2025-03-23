import React, { Suspense } from "react";
import { Layout, MyLoader } from "components";
import { AuthRoute } from "routes";
import "./index.css";
import "antd/dist/reset.css";
import {
  AppContextProvider,
  ConsigneeContextProvider,
  OptionContextProvider,
  UtilityContextProvider,
  WalletContextProvider,
  WithdrawContextProvider,
} from "context";
import Init from "./init";

const App = () => {
  return (
    <Suspense fallback={<MyLoader />}>
      <AppContextProvider>
        <OptionContextProvider>
          <WalletContextProvider>
            <ConsigneeContextProvider>
              <UtilityContextProvider>
                <WithdrawContextProvider>
                  <Init>
                    <Layout>{AuthRoute()}</Layout>
                  </Init>
                </WithdrawContextProvider>
              </UtilityContextProvider>
            </ConsigneeContextProvider>
          </WalletContextProvider>
        </OptionContextProvider>
      </AppContextProvider>
    </Suspense>
  );
};

export default App;
