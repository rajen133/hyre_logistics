import React from "react";
import { Route } from "react-router-dom";

import { ParamsStringEnum, BusinessPermissionEnum } from "interfaces";
import { AuthWrapper } from "components";

import { EditEventPage, EventPage } from "./pages";
import { EventContextProvider } from "./context";

function Index() {
  return (
    <Route path="/event" Component={EventContextProvider}>
      <Route
        path={""}
        element={
          <AuthWrapper business_permission={BusinessPermissionEnum.EVENT_VIEW}>
            <EventPage />
          </AuthWrapper>
        }
      />
      <Route
        path={"create"}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.EVENT_CREATE}
          >
            <EditEventPage />
          </AuthWrapper>
        }
      />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={
          <AuthWrapper
            business_permission={BusinessPermissionEnum.EVENT_UPDATE}
          >
            <EditEventPage />
          </AuthWrapper>
        }
      />
    </Route>
  );
}

export default Index;
