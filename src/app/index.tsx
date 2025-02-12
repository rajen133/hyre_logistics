import React, { Suspense } from "react";
import {
  AppContextProvider,
  OptionContextProvider,
  ConfirmContextProvider,
  DashboardContextProvider,
  PusherContextProvider,
  NotificationContextProvider,
  StudentLeaveRequestContextProvider,
  StaffLeaveRequestContextProvider,
  BillingHandlerContextProvider,
  RoutineContextProvider,
} from "context";
import { AuthRoutes } from "routes";
import Layout from "layout";
import "./index.css";
import AppStartup from "./AppStartup";
import { Loader } from "components";
const App = () => {
  return (
    <Suspense fallback={<Loader />}>
      <ConfirmContextProvider>
        <AppContextProvider>
          <OptionContextProvider>
            <BillingHandlerContextProvider>
              <PusherContextProvider>
                <DashboardContextProvider>
                  <StudentLeaveRequestContextProvider>
                    <StaffLeaveRequestContextProvider>
                      <NotificationContextProvider>
                        <RoutineContextProvider>
                          <Layout>
                            <Suspense fallback={<Loader />}>
                              <AuthRoutes />
                              <AppStartup />
                            </Suspense>
                          </Layout>
                        </RoutineContextProvider>
                      </NotificationContextProvider>
                    </StaffLeaveRequestContextProvider>
                  </StudentLeaveRequestContextProvider>
                </DashboardContextProvider>
              </PusherContextProvider>
            </BillingHandlerContextProvider>
          </OptionContextProvider>
        </AppContextProvider>
      </ConfirmContextProvider>
    </Suspense>
  );
};

export default App;
