import React from "react";
import { Navigate, Route } from "react-router-dom";
import { PageLinks } from "constant";
import { PageTransition } from "components";
import HumeLayout from "./components/HumeLayout";
import CampaignCreatePage from "./pages/CampaignCreatePage";
import CampaignListPage from "./pages/CampaignListPage";
import DashboardPage from "./pages/DashboardPage";
import ReportsPage from "./pages/ReportsPage";
import SenderAddressPage from "./pages/SenderAddressPage";
import TemplateCreatePage from "./pages/TemplateCreatePage";
import TemplateEditPage from "./pages/TemplateEditPage";
import TemplateListPage from "./pages/TemplateListPage";
import TemplateDetailPage from "./pages/TemplateDetailPage";
import ActionsListPage from "./pages/ActionsListPage";
import ActionsCreatePage from "./pages/ActionsCreatePage";

function Index() {
  return (
    <Route path="apps/hume" element={<HumeLayout />}>
      <Route index element={<Navigate to={PageLinks.hume.dashboard} replace />} />
      <Route
        path="dashboard"
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <DashboardPage />
          </PageTransition>
        }
      />
      <Route
        path="campaign"
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <CampaignListPage />
          </PageTransition>
        }
      />
      <Route
        path="campaign/create"
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <CampaignCreatePage />
          </PageTransition>
        }
      />
      <Route
        path="actions"
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <ActionsListPage />
          </PageTransition>
        }
      />
      <Route
        path="actions/create"
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <ActionsCreatePage />
          </PageTransition>
        }
      />
      <Route
        path="template"
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <TemplateListPage />
          </PageTransition>
        }
      />
      <Route
        path="template/create"
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <TemplateCreatePage />
          </PageTransition>
        }
      />
      <Route
        path="template/create/:channel"
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <TemplateCreatePage />
          </PageTransition>
        }
      />
      <Route
        path="template/:id/edit"
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <TemplateEditPage />
          </PageTransition>
        }
      />
      <Route
        path="template/:id"
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <TemplateDetailPage />
          </PageTransition>
        }
      />
      <Route
        path="settings/sender-address"
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <SenderAddressPage />
          </PageTransition>
        }
      />
      <Route
        path="reports"
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <ReportsPage />
          </PageTransition>
        }
      />
    </Route>
  );
}

export default Index;
