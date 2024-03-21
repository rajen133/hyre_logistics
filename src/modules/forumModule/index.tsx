import React from "react";
import { Route } from "react-router-dom";
import { ParamsStringEnum } from "interfaces";
import { ForumDetailsPage, EditForumPage, ForumPage } from "./pages";
import { ForumContextProvider } from "./context";
import { MyQueryTab, QueryTab } from "./tabs";

function Index() {
  return (
    <Route path="/forum" Component={ForumContextProvider}>
      <Route path={""} element={<ForumPage />}>
        <Route path={""} element={<QueryTab />} />
        <Route path={"my"} element={<MyQueryTab />} />
      </Route>
      <Route path={"create"} element={<EditForumPage />} />
      <Route
        path={`edit/:${ParamsStringEnum.ID}`}
        element={<EditForumPage />}
      />{" "}
      <Route
        path={`details/:${ParamsStringEnum.ID}`}
        element={<ForumDetailsPage />}
      />
    </Route>
  );
}

export default Index;
