import React from "react";
import { Navigate, Route } from "react-router-dom";
import { PageLinks } from "constant";
import { CanAccessPage, PageTransition } from "components";
import HumeLayout from "./components/HumeLayout";
import { lazy } from "react";
import { AccessPolicyEnum } from "interfaces";
import { useHumeAccess, HUME_POLICY } from "./access";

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

function HumeIndexRedirect() {
  const { firstAccessibleRoute } = useHumeAccess();

  if (!firstAccessibleRoute) {
    return (
      <CanAccessPage requirement={HUME_POLICY.readCampaigns}>
        <></>
      </CanAccessPage>
    );
  }

  return <Navigate to={firstAccessibleRoute} replace />;
}

function HumeAccessPage({
  requirement,
  children,
}: {
  requirement: AccessPolicyEnum;
  children: React.ReactNode;
}) {
  return <CanAccessPage requirement={requirement}>{children}</CanAccessPage>;
}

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
      <Route index element={<HumeIndexRedirect />} />
      <Route
        path="dashboard"
        element={
          <HumeAccessPage requirement={HUME_POLICY.readCampaigns}>
            <PageTransition transactionType={"slideRightFade"}>
              <DashboardPage />
            </PageTransition>
          </HumeAccessPage>
        }
      />
      <Route
        path="campaign"
        element={
          <HumeAccessPage requirement={HUME_POLICY.readCampaigns}>
            <PageTransition transactionType={"slideRightFade"}>
              <CampaignListPage />
            </PageTransition>
          </HumeAccessPage>
        }
      />
      <Route
        path="campaign/create"
        element={
          <HumeAccessPage requirement={HUME_POLICY.manageCampaigns}>
            <PageTransition transactionType={"slideRightFade"}>
              <CampaignCreatePage />
            </PageTransition>
          </HumeAccessPage>
        }
      />
      <Route
        path="actions"
        element={
          <HumeAccessPage requirement={HUME_POLICY.readActionMappings}>
            <PageTransition transactionType={"slideRightFade"}>
              <ActionsListPage />
            </PageTransition>
          </HumeAccessPage>
        }
      />
      <Route
        path="actions/create"
        element={
          <HumeAccessPage requirement={HUME_POLICY.manageActionMappings}>
            <PageTransition transactionType={"slideRightFade"}>
              <ActionsCreatePage />
            </PageTransition>
          </HumeAccessPage>
        }
      />
      <Route
        path="actions/:id/edit"
        element={
          <HumeAccessPage requirement={HUME_POLICY.manageActionMappings}>
            <PageTransition transactionType={"slideRightFade"}>
              <ActionsCreatePage />
            </PageTransition>
          </HumeAccessPage>
        }
      />
      <Route
        path="template"
        element={
          <HumeAccessPage requirement={HUME_POLICY.readTemplates}>
            <PageTransition transactionType={"slideRightFade"}>
              <TemplateListPage />
            </PageTransition>
          </HumeAccessPage>
        }
      />
      <Route
        path="template/create"
        element={
          <HumeAccessPage requirement={HUME_POLICY.manageTemplates}>
            <PageTransition transactionType={"slideRightFade"}>
              <TemplateCreatePage />
            </PageTransition>
          </HumeAccessPage>
        }
      />
      <Route
        path="template/create/:channel"
        element={
          <HumeAccessPage requirement={HUME_POLICY.manageTemplates}>
            <PageTransition transactionType={"slideRightFade"}>
              <TemplateCreatePage />
            </PageTransition>
          </HumeAccessPage>
        }
      />
      <Route
        path="template/:id/edit"
        element={
          <HumeAccessPage requirement={HUME_POLICY.manageTemplates}>
            <PageTransition transactionType={"slideRightFade"}>
              <TemplateEditPage />
            </PageTransition>
          </HumeAccessPage>
        }
      />
      <Route
        path="template/:id"
        element={
          <HumeAccessPage requirement={HUME_POLICY.readTemplates}>
            <PageTransition transactionType={"slideRightFade"}>
              <TemplateDetailPage />
            </PageTransition>
          </HumeAccessPage>
        }
      />
      <Route
        path="contact-lists/create"
        element={
          <HumeAccessPage requirement={HUME_POLICY.manageContactLists}>
            <PageTransition transactionType={"slideRightFade"}>
              <ContactListCreatePage />
            </PageTransition>
          </HumeAccessPage>
        }
      />
      <Route
        path="contact-lists/:id/edit"
        element={
          <HumeAccessPage requirement={HUME_POLICY.manageContactLists}>
            <PageTransition transactionType={"slideRightFade"}>
              <ContactListCreatePage />
            </PageTransition>
          </HumeAccessPage>
        }
      />
      <Route
        path="contact-lists/:listId/segments/create"
        element={
          <HumeAccessPage requirement={HUME_POLICY.manageSegments}>
            <PageTransition transactionType={"slideRightFade"}>
              <SegmentCreatePage />
            </PageTransition>
          </HumeAccessPage>
        }
      />
      <Route
        path="contact-lists/:listId/segments/:segmentId/edit"
        element={
          <HumeAccessPage requirement={HUME_POLICY.manageSegments}>
            <PageTransition transactionType={"slideRightFade"}>
              <SegmentCreatePage />
            </PageTransition>
          </HumeAccessPage>
        }
      />
      <Route
        path="contact-lists/:listId/segments/:segmentId"
        element={
          <HumeAccessPage requirement={HUME_POLICY.readSegments}>
            <PageTransition transactionType={"slideRightFade"}>
              <SegmentDetailPage />
            </PageTransition>
          </HumeAccessPage>
        }
      />
      <Route
        path="contact-lists/:id"
        element={
          <HumeAccessPage requirement={HUME_POLICY.readContactLists}>
            <PageTransition transactionType={"slideRightFade"}>
              <ContactListDetailPage />
            </PageTransition>
          </HumeAccessPage>
        }
      />
      <Route
        path="contact-lists"
        element={
          <HumeAccessPage requirement={HUME_POLICY.readContactLists}>
            <PageTransition transactionType={"slideRightFade"}>
              <ContactListPage />
            </PageTransition>
          </HumeAccessPage>
        }
      />
      <Route
        path="settings/sender-address"
        element={
          <HumeAccessPage requirement={HUME_POLICY.readSenderAddresses}>
            <PageTransition transactionType={"slideRightFade"}>
              <SenderAddressPage />
            </PageTransition>
          </HumeAccessPage>
        }
      />
      <Route path="settings" element={<Navigate to={PageLinks.hume.senderAddress} replace />} />
      <Route
        path="settings/usage"
        element={
          <HumeAccessPage requirement={HUME_POLICY.readMessages}>
            <PageTransition transactionType={"slideRightFade"}>
              <UsagePage />
            </PageTransition>
          </HumeAccessPage>
        }
      />
      <Route
        path="reports"
        element={
          <HumeAccessPage requirement={HUME_POLICY.readMessages}>
            <PageTransition transactionType={"slideRightFade"}>
              <ReportsPage />
            </PageTransition>
          </HumeAccessPage>
        }
      />
    </Route>
  );
}

export default Index;
