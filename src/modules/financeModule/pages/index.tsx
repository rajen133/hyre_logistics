import { lazy } from "react";

const EditExpensesPage = lazy(() => import("./EditExpensesPage"));
const ExpensesPage = lazy(() => import("./ExpensesPage"));
const ExpensesDetailsPage = lazy(() => import("./ExpensesDetailsPage"));

export { ExpensesPage, EditExpensesPage, ExpensesDetailsPage };
