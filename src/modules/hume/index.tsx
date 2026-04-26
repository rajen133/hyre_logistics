import React from "react";
import { Navigate, Route } from "react-router-dom";
import { PageLinks } from "constant";
import { CanAccessPage, PageTransition } from "components";
import HumeLayout from "./components/HumeLayout";
import { lazy } from "react";
import { AccessPolicyEnum } from "interfaces";

const CampaignCreatePage = lazy(() => import("./pages/CampaignCreatePage"));
const CampaignListPage = lazy(() => import("./pages/CampaignListPage"));
const ContactListCreatePage = lazy(() => import("./pages/ContactListCreatePage"));
const ContactListDetailPage = lazy(() => import("./pages/ContactListDetailPage"));
const ContactListPage = lazy(() => import("./pages/ContactListPage"));
const DashboardPage = lazy(() => import("./pages/DashboardPage"));
const ReportsPage = lazy(() => import("./pages/ReportsPage"));
const UsagePage = lazy(() => import("./pages/UsagePage"));
const SenderAddressPage = lazy(() => import("./pages/SenderAddressPage"));
const SegmentCreatePage = lazy(() => import("./pages/SegmentCreatePage"));
const SegmentDetailPage = lazy(() => import("./pages/SegmentDetailPage"));
const TemplateCreatePage = lazy(() => import("./pages/TemplateCreatePage"));
const TemplateEditPage = lazy(() => import("./pages/TemplateEditPage"));
const TemplateListPage = lazy(() => import("./pages/TemplateListPage"));
const TemplateDetailPage = lazy(() => import("./pages/TemplateDetailPage"));
const ActionsListPage = lazy(() => import("./pages/ActionsListPage"));
const ActionsCreatePage = lazy(() => import("./pages/ActionsCreatePage"));

function Index() {
  return (
    <Route
      path="apps/hume"
      element={
        <CanAccessPage requirement={AccessPolicyEnum.APPS}>
          <HumeLayout />
        </CanAccessPage>
      }
    >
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
        path="actions/:id/edit"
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
        path="contact-lists/create"
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <ContactListCreatePage />
          </PageTransition>
        }
      />
      <Route
        path="contact-lists/:id/edit"
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <ContactListCreatePage />
          </PageTransition>
        }
      />
      <Route
        path="contact-lists/:listId/segments/create"
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <SegmentCreatePage />
          </PageTransition>
        }
      />
      <Route
        path="contact-lists/:listId/segments/:segmentId/edit"
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <SegmentCreatePage />
          </PageTransition>
        }
      />
      <Route
        path="contact-lists/:listId/segments/:segmentId"
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <SegmentDetailPage />
          </PageTransition>
        }
      />
      <Route
        path="contact-lists/:id"
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <ContactListDetailPage />
          </PageTransition>
        }
      />
      <Route
        path="contact-lists"
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <ContactListPage />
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
      <Route path="settings" element={<Navigate to={PageLinks.hume.senderAddress} replace />} />
      <Route
        path="settings/usage"
        element={
          <PageTransition transactionType={"slideRightFade"}>
            <UsagePage />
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
