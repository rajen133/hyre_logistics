import { lazy } from "react";

const EditBankPage = lazy(() => import("./EditBankPage"));
const BankPage = lazy(() => import("./BankPage"));

export { EditBankPage, BankPage };
