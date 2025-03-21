import TransactionContextProvider, {
  TransactionContext,
} from "./TransactionContext";

import { Outlet } from "react-router-dom";

export default function () {
  return (
    <TransactionContextProvider>
      <Outlet />
    </TransactionContextProvider>
  );
}

export { TransactionContext };
