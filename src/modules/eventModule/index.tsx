import React from "react";
import { Route } from "react-router-dom";

import { ParamsStringEnum } from "interfaces";

import { EditEventPage, EventPage } from "./pages";
import { EventContextProvider } from "./context";

function Index() {
  return (
    <Route path="/event" Component={EventContextProvider}>
      <Route path={""} element={<EventPage />} />
      <Route path={"create"} element={<EditEventPage />} />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={<EditEventPage />}
      />
    </Route>
  );
}

export default Index;
