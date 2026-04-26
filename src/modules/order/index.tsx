import React from "react";
import { Route } from "react-router-dom";
import {
  ActivityDetailsPage,
  ActivityPage,
  EditFITPage,
  NewRequestPage,
  SupportChatPage,
  SupportPage,
  WayBillDetailsPage,
} from "./pages";
import ContextProvider from "./context";
import { AccessPolicyEnum, ParamsNames } from "interfaces";
import { CanAccessPage, PageTransition } from "components";
import "./style.css";

function Index() {
  return (
    <Route path={"order/"} element={<ContextProvider />}>
      <Route
        path={"shipment-request"}
        element={
          <PageTransition>
            <CanAccessPage requirement={AccessPolicyEnum.USER_ONLY}>
              <NewRequestPage />
            </CanAccessPage>
          </PageTransition>
        }
      />
      <Route
        path={"create-fit"}
        element={
          <CanAccessPage requirement={AccessPolicyEnum.FIT_CREATE}>
            <EditFITPage />
          </CanAccessPage>
        }
      />{" "}
      <Route
        path={`edit-fit/:${ParamsNames.ID}`}
        element={
          <CanAccessPage requirement={AccessPolicyEnum.FIT_READ}>
            <EditFITPage />
          </CanAccessPage>
        }
      />
      <Route
        path={"activity"}
        element={
          <PageTransition>
            <ActivityPage />
          </PageTransition>
        }
      >
        <Route path={``} element={<ActivityDetailsPage />} />
      </Route>
      <Route
        path={`activity/details/:${ParamsNames.ID}`}
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <ActivityDetailsPage />
          </PageTransition>
        }
      />{" "}
      <Route
        path={"support"}
        element={
          <PageTransition>
            <SupportPage />
          </PageTransition>
        }
      >
        <Route path={``} element={<SupportChatPage />} />
      </Route>
      <Route
        path={`support/details`}
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <SupportChatPage />
          </PageTransition>
        }
      />
    </Route>
  );
}

export function PublicOrderRoute() {
  return (
    <Route path={"order/"} element={<ContextProvider />}>
      <Route path={"track"} element={<WayBillDetailsPage />} />
    </Route>
  );
}

export default Index;
