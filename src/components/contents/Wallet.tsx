import React, { useState } from "react";
import { AppIconType, IWallet } from "interfaces";
import { commaSeparator, getIconsHandler } from "utils";
import moment from "moment";
import WalletBG from "assets/walletbg.jpg";
import { useNavigate } from "react-router-dom";
import { PageLinks } from "constant";

function Wallet({
  wallet,
  isLoading,
  isMyWallet,
}: {
  wallet?: IWallet;
  isLoading?: boolean;
  isMyWallet?: boolean;
}) {
  const WalletIcon = getIconsHandler(AppIconType.WALLET);
  const [showBalance, setShowBalance] = useState(false);
  const navigate = useNavigate();
  const RightIcon = getIconsHandler(AppIconType.RIGHT_ARROW);
  return (
    <div
      style={{
        backgroundImage: `url(${WalletBG})`,
      }}
      className="relative flex bg-no-repeat bg-center bg-cover flex-col gap-5 p-5  shadow-md mt-5 rounded-lg text-black"
    >
      <div className={"flex items-center gap-2"}>
        <WalletIcon className={"text-2xl"} />
        <span className="text-lg">Hyre Balance</span>
      </div>
      <div className={"flex items-end justify-between"}>
        <div
          className={"flex flex-col"}
          onClick={() => setShowBalance((e) => !e)}
        >
          <span className="text-3xl font-bold">
            <span className={"text-xl"}>NPR</span>{" "}
            <span>
              {showBalance
                ? commaSeparator(wallet?.availableBalance || 0)
                : "XXXX"}
            </span>
          </span>
          <span className="text-xs">
            Last updated:{" "}
            {wallet?.lastBalanceAddedAt
              ? moment(wallet?.lastBalanceAddedAt).format("YYYY-MM-DD hh:mm A")
              : "N/A"}
          </span>
        </div>
        {isMyWallet && (
          <div
            onClick={() => navigate(PageLinks.wallet.transaction)}
            className={"flex items-center text-xs font-medium"}
          >
            <span>Transactions</span>
            <RightIcon />
          </div>
        )}
      </div>
    </div>
  );
}

export default Wallet;
