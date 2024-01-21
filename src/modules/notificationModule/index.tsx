import React from "react";
import { Route } from "react-router-dom";

import { ParamsStringEnum } from "interfaces";

import { EditNoticePage, NoticePage, SMSPage, EditSMSPage } from "./pages";
import ContextProvider from "./context";

function Index() {
  return (
    <Route path={"notification"} Component={ContextProvider}>
      <Route path="notices">
        <Route path={""} element={<NoticePage />} />
        <Route path={"create"} element={<EditNoticePage />} />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={<EditNoticePage />}
        />
      </Route>
      <Route path="sms">
        <Route path={""} element={<SMSPage />} />
        <Route path={"create"} element={<EditSMSPage />} />
        <Route
          path={`edit/:${ParamsStringEnum.ID}`}
          element={<EditSMSPage />}
        />
      </Route>
    </Route>
  );
}

export default Index;
