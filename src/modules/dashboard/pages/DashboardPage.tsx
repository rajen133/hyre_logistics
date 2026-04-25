import React, { useContext, useEffect, useState } from "react";
import { MyButton, PageTemplate, Wallet } from "components";
import { useNavigate } from "react-router-dom";
import { useAuthorization, useHyreAnalytics } from "hooks";
import { AppIconType, KycStatusEnum } from "interfaces";
import { Progress } from "antd";
import { ACCESS_REQUIREMENTS, PageLinks } from "constant";
import { MdFullscreen, MdFullscreenExit } from "react-icons/md";
import {
  ActiveShipmentsSection,
  FindRateComponent,
  LoadBalanceComponent,
  WithdrawRequestComponent,
} from "../components";
import { useAppContext, WalletContext } from "context";
import { getIconsHandler } from "utils";

function DashboardPage() {
  const navigate = useNavigate();
  const { userDetails, kycStatus, isAdmin, isUser, canAccessRequirement } = useAuthorization();
  const isVerified = kycStatus === KycStatusEnum.VERIFIED;
  const { myWallet, isMyWalletLoading } = useContext(WalletContext);
  const NotificationIcon = getIconsHandler(AppIconType.NOTIFICATION);
  const { count } = useAppContext();
  const { trackCtaClicked } = useHyreAnalytics();
  const [isFullscreen, setIsFullscreen] = useState(false);
  const canReadNotifications = canAccessRequirement(ACCESS_REQUIREMENTS.readNotifications);
  const canReadWallet = canAccessRequirement(ACCESS_REQUIREMENTS.readWallet);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    handleFullscreenChange();
    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  const handleFullscreenToggle = async () => {
    if (typeof document === "undefined") return;

    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }

    await document.documentElement.requestFullscreen();
  };

  const onFullscreenButtonClick = () => {
    void handleFullscreenToggle();
  };

  return (
    <PageTemplate>
      <div className={"flex flex-col gap-5"}>
        <div className={"flex items-center justify-between"}>
          <div className={"flex items-center gap-4"}>
            <div className={" text-lg"}>
              Hi, <span className={"font-bold"}>{userDetails?.name?.first}</span>
            </div>
          </div>
          <div className={"flex items-center gap-2"}>
            {isAdmin && (
              <button
                type="button"
                onClick={onFullscreenButtonClick}
                aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                title={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                className={"bg-gray-100 p-2 rounded-full cursor-pointer hover:bg-gray-50"}
              >
                {isFullscreen ? (
                  <MdFullscreenExit className={"text-[20px]"} />
                ) : (
                  <MdFullscreen className={"text-[20px]"} />
                )}
              </button>
            )}
            {canReadNotifications ? (
              <button
                type="button"
                onClick={() => navigate(PageLinks.setup.notifications)}
                aria-label="Open notifications"
                className={"relative bg-gray-100 p-2 rounded-full cursor-pointer hover:bg-gray-50"}
              >
                <NotificationIcon className={"text-[20px]"} />
                {count?.notificationCount > 0 && (
                  <div
                    className={
                      "absolute right-2 top-2 bg-red-600 h-3 w-3 rounded-full border border-white"
                    }
                  ></div>
                )}
              </button>
            ) : null}
          </div>
        </div>
        <div className={"max-w-[500px] flex flex-col gap-5"}>
          {canReadWallet ? (
            <div>
              {/*wallet*/}
              <Wallet isMyWallet wallet={myWallet} isLoading={isMyWalletLoading} />
              {/* Balance Section */}
              {!isAdmin && (
                <div className={"grid grid-cols-2 gap-2 mt-2"}>
                  <LoadBalanceComponent />
                  <WithdrawRequestComponent />
                </div>
              )}
            </div>
          ) : null}

          {!isVerified && isUser && (
            <VerifyAccountCard
              onVerifyClick={() => {
                trackCtaClicked({
                  ctaName: "verify_now",
                  ctaLocation: "dashboard",
                });
              }}
            />
          )}
          {isUser && <FindRateComponent />}
          {isUser && <ActiveShipmentsSection />}
        </div>
      </div>
    </PageTemplate>
  );
}

const VerifyAccountCard = ({ onVerifyClick }: { onVerifyClick: () => void }) => {
  const navigate = useNavigate();
  return (
    <div className="w-full rounded-2xl flex items-start justify-between">
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-1">Verify Your Account</h2>
        <p className="text-sm text-gray-600 mb-4">
          Complete your KYC verification to use all services.
        </p>
        <MyButton
          onClick={() => {
            onVerifyClick();
            navigate(PageLinks.kyc.my);
          }}
          color={"blue"}
          className={"rounded-full"}
          size={"middle"}
          name={"Verify Now"}
        />
      </div>

      <div className="">
        <Progress
          type="dashboard"
          percent={50}
          showInfo={false}
          strokeColor={{
            "0%": "#87d068",
            "50%": "#ffe58f",
            "100%": "#ffccc7",
          }}
        />
      </div>
    </div>
  );
};

export default DashboardPage;
