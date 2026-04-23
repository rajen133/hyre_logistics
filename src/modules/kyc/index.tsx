import React from "react";
import { Route } from "react-router-dom";
import { ACCESS_REQUIREMENTS } from "constant";
import { EditKycPage, KYCDetailsPage, KYCPage, MyKycPage } from "./pages";
import { ParamsNames } from "interfaces";
import { CanAccessPage, PageTransition } from "components";

function Index() {
  return (
    <Route path="/kyc">
      <Route
        path={""}
        element={
          <CanAccessPage requirement={ACCESS_REQUIREMENTS.kycManagement}>
            <KYCPage />
          </CanAccessPage>
        }
      >
        <Route
          path={``}
          element={
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.kycManagement}>
              <KYCDetailsPage />
            </CanAccessPage>
          }
        />
      </Route>
      <Route
        path={`details/:${ParamsNames.ID}`}
        element={
          <CanAccessPage requirement={ACCESS_REQUIREMENTS.kycManagement}>
            <KYCDetailsPage />
          </CanAccessPage>
        }
      />
      <Route
        path={"my"}
        element={
          <PageTransition>
            <CanAccessPage requirement={ACCESS_REQUIREMENTS.myKyc}>
              <MyKycPage />
            </CanAccessPage>
          </PageTransition>
        }
      />
      <Route
        path={"edit"}
        element={
          <CanAccessPage requirement={ACCESS_REQUIREMENTS.myKyc}>
            <EditKycPage />
          </CanAccessPage>
        }
      />{" "}
      <Route
        path={`edit/:${ParamsNames.ID}`}
        element={
          <CanAccessPage requirement={ACCESS_REQUIREMENTS.kycManagement}>
            <EditKycPage />
          </CanAccessPage>
        }
      />
    </Route>
  );
}

export default Index;
