import React from "react";
import { Route, Routes } from "react-router-dom";

import { PrivateRouteComponent, PublicRouteComponent } from "./components";
import {
  AuthRoutes,
  DashboardRoutes,
  GradeRoutes,
  SectionRoutes,
  HouseRoutes,
  SubjectRoutes,
  YearRoutes,
  BankRoutes,
  ProfileRoutes,
  StaffRoutes,
  StudentRoutes,
  AssignmentRoutes,
  ExamTypesRoutes,
  ExamRoutes,
  GradeExamRoutes,
  QuestionCategoryRoutes,
  ExamScheduleRoutes,
  StudentAttendanceRoutes,
  QuestionRoutes,
  EventRoutes,
  ResultRoutes,
  NotificationRoutes,
  LibraryRoutes,
  AccessControlRoutes,
  BillingRoutes,
  ForumRoutes,
  NoteRoutes,
  ReportRoutes,
  PayrollRoutes,
  InventoryRoutes,
  TenantRoutes,
  FeedbackRoutes,
  FinanceRoutes,
} from "../modules";

export default function AuthRoute() {
  return (
    <Routes>
      <Route path="/" element={<PublicRouteComponent />}>
        {AuthRoutes()}
      </Route>
      <Route path="/" element={<PrivateRouteComponent />}>
        {InventoryRoutes()}
        {NoteRoutes()}
        {DashboardRoutes()}
        {ForumRoutes()}
        {StudentRoutes()}
        {BankRoutes()}
        {GradeRoutes()}
        {SectionRoutes()}
        {HouseRoutes()}
        {SubjectRoutes()}
        {YearRoutes()}
        {ProfileRoutes()}
        {StaffRoutes()}
        {AssignmentRoutes()}
        {ExamTypesRoutes()}
        {ExamRoutes()}
        {GradeExamRoutes()}
        {ExamScheduleRoutes()}
        {QuestionCategoryRoutes()}
        {StudentAttendanceRoutes()}
        {QuestionRoutes()}
        {EventRoutes()}
        {NotificationRoutes()}
        {ResultRoutes()}
        {LibraryRoutes()}
        {AccessControlRoutes()}
        {BillingRoutes()}
        {ReportRoutes()}
        {PayrollRoutes()}
        {TenantRoutes()}
        {FeedbackRoutes()}
        {FinanceRoutes()}
      </Route>

      {/*<Route path="*" element={<Page404 />} />*/}
    </Routes>
  );
}
