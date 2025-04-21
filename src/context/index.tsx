import AppContextProvider, { useAppContext } from "./AppContext";
import OptionContextProvider, { OptionContext } from "./OptionContext";
import ConsigneeContextProvider, { ConsigneeContext } from "./ConsigneeContext";
import WalletContextProvider, { WalletContext } from "./WalletContext";
import UtilityContextProvider, { UtilityContext } from "./UtilityContext";
import WithdrawContextProvider, { WithdrawContext } from "./WithdrawContext";
import NotificationContextProvider, {
  NotificationContext,
} from "./NotificationContext";
import RatingContextProvider, { RatingContext } from "./RatingContext";
import React from "react";

export default function AppContext({ children }) {
  return (
    <AppContextProvider>
      <OptionContextProvider>
        <NotificationContextProvider>
          <RatingContextProvider>
            <WalletContextProvider>
              <ConsigneeContextProvider>
                <UtilityContextProvider>
                  <WithdrawContextProvider>{children}</WithdrawContextProvider>
                </UtilityContextProvider>
              </ConsigneeContextProvider>
            </WalletContextProvider>
          </RatingContextProvider>
        </NotificationContextProvider>
      </OptionContextProvider>
    </AppContextProvider>
  );
}

export {
  useAppContext,
  NotificationContext,
  WithdrawContext,
  UtilityContext,
  WalletContext,
  ConsigneeContext,
  OptionContext,
  RatingContext,
};
