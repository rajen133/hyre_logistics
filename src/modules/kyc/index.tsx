import React from "react";
import { Route } from "react-router-dom";
import { EditKycPage, KYCDetailsPage, KYCPage, MyKycPage } from "./pages";
import { AccessPolicyEnum, ParamsNames } from "interfaces";
import { CanAccessPage, PageTransition } from "components";

function Index() {
  return (
    <Route path="/kyc">
      <Route
        path={""}
        element={
          <CanAccessPage requirement={AccessPolicyEnum.KYC_MANAGEMENT}>
            <KYCPage />
          </CanAccessPage>
        }
      >
        <Route
          path={``}
          element={
            <CanAccessPage requirement={AccessPolicyEnum.KYC_MANAGEMENT}>
              <KYCDetailsPage />
            </CanAccessPage>
          }
        />
      </Route>
      <Route
        path={`details/:${ParamsNames.ID}`}
        element={
          <CanAccessPage requirement={AccessPolicyEnum.KYC_MANAGEMENT}>
            <KYCDetailsPage />
          </CanAccessPage>
        }
      />
      <Route
        path={"my"}
        element={
          <PageTransition>
            <CanAccessPage requirement={AccessPolicyEnum.MY_KYC}>
              <MyKycPage />
            </CanAccessPage>
          </PageTransition>
        }
      />
      <Route
        path={"edit"}
        element={
          <CanAccessPage requirement={AccessPolicyEnum.MY_KYC}>
            <EditKycPage />
          </CanAccessPage>
        }
      />{" "}
      <Route
        path={`edit/:${ParamsNames.ID}`}
        element={
          <CanAccessPage requirement={AccessPolicyEnum.KYC_MANAGEMENT}>
            <EditKycPage />
          </CanAccessPage>
        }
      />
    </Route>
  );
}

export default Index;
