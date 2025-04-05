import React, { useEffect, useState } from "react";
import { AppIconType, IWallet } from "interfaces";
import { commaSeparator, getIconsHandler } from "utils";
import moment from "moment";
import WalletBG from "assets/walletbg.jpg";
import { useNavigate } from "react-router-dom";
import { PageLinks } from "constant";
import { useApiManager } from "hooks";

function Wallet({
  wallet,
  isLoading,
  isMyWallet,
  type,
  ownerType,
  ownerId,
}: {
  wallet?: IWallet;
  isLoading?: boolean;
  isMyWallet?: boolean;
  type?: "main" | "summery";
  ownerType?: string;
  ownerId?: string;
}) {
  const WalletIcon = getIconsHandler(AppIconType.WALLET);
  const [showBalance, setShowBalance] = useState(false);
  const navigate = useNavigate();
  const RightIcon = getIconsHandler(AppIconType.RIGHT_ARROW);

  const {
    getCustomerWalletDetailsHandler,
    isCustomerWalletDetailsLoading,
    customerWalletDetails,
  } = useApiManager();

  const walletDetails = ownerId ? customerWalletDetails : wallet;

  useEffect(() => {
    (async () => {
      if (ownerId) {
        await getCustomerWalletDetailsHandler(ownerId, ownerType);
      }
    })();
  }, [ownerId]);

  if (type == "summery") {
    return (
      <div
        onClick={() => setShowBalance((e) => !e)}
        className={
          "flex items-center cursor-pointer select-none justify-between  p-2 rounded-md bg-gray-100"
        }
      >
        <div className={"flex items-center gap-2"}>
          <WalletIcon className={"text-xl"} />
          <div className={"flex flex-col"}>
            <span className={"text-black font-bold"}>NPR</span>
            <span className={"text-gray-500 text-xs"}>
              Total available balance
            </span>
          </div>
        </div>

        <div className={"flex items-center gap-2"}>
          <span className="text-lg font-bold">
            <span className={"text-sm"}>Rs.</span>{" "}
            <span>
              {showBalance
                ? commaSeparator(walletDetails?.availableBalance || 0)
                : "XXXX"}
            </span>
          </span>
        </div>
      </div>
    );
  }
  return (
    <div
      style={{
        backgroundImage: `url(${WalletBG})`,
      }}
      className="relative flex bg-no-repeat select-none bg-center bg-cover flex-col gap-5 p-5  shadow-md mt-5 rounded-lg text-black"
    >
      <div className={"flex items-center gap-2"}>
        <WalletIcon className={"text-2xl"} />
        <span className="text-lg">Hyre Balance</span>
      </div>
      <div className={"flex items-end justify-between"}>
        <div
          className={"flex flex-col cursor-pointer"}
          onClick={() => setShowBalance((e) => !e)}
        >
          <span className="text-3xl font-bold">
            <span className={"text-xl"}>NPR</span>{" "}
            <span>
              {showBalance
                ? commaSeparator(walletDetails?.availableBalance || 0.0)
                : "XXX"}
            </span>
          </span>
          <span className="text-xs">
            Last updated:{" "}
            {walletDetails?.lastBalanceAddedAt
              ? moment(walletDetails?.lastBalanceAddedAt).format(
                  "YYYY-MM-DD hh:mm A",
                )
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
