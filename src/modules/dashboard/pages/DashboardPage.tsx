import React, { useContext } from "react";
import { MyButton, PageTemplate } from "components";
import { useNavigate } from "react-router-dom";
import { useAuthorization } from "hooks";
import moment from "moment";
import WalletBG from "assets/walletbg.jpg";
import RequestImage from "assets/request.svg";
import { AppIconType, KycStatusEnum, UserType } from "interfaces";
import { Alert } from "antd";
import { PageLinks } from "constant";
import { LoadBalanceComponent, WithdrawRequestComponent } from "../components";
import { WalletContext } from "context";

function DashboardPage() {
  const navigate = useNavigate();
  const { userDetails, kycStatus, currentRole } = useAuthorization();
  const isVerified = kycStatus === KycStatusEnum.VERIFIED;
  const isUser = currentRole === UserType.USER;
  const { myWallet, isMyWalletLoading } = useContext(WalletContext);
  return (
    <PageTemplate>
      <div className={"flex flex-col max-w-[500px]"}>
        <div className={" text-lg"}>
          Hi <span className={"font-bold"}>{userDetails?.name?.first},</span>
        </div>
        {/*wallet*/}
        {/* Balance Section */}
        <div
          style={{
            backgroundImage: `url(${WalletBG})`,
          }}
          className="flex bg-no-repeat bg-center bg-cover flex-col gap-10 p-5  shadow-md mt-5 rounded-lg text-black"
        >
          <span className="text-lg">Available Balance</span>
          <div className={"flex flex-col"}>
            <span className="text-3xl font-bold">
              NPR. {myWallet?.availableBalance}
            </span>
            <span className="text-xs">
              Last updated:{" "}
              {myWallet?.lastBalanceAddedAt
                ? moment(myWallet?.lastBalanceAddedAt).format(
                    "YYYY-MM-DD hh:mm A",
                  )
                : "N/A"}
            </span>
          </div>
        </div>

        <div className={"grid grid-cols-2 gap-2 mt-2"}>
          <LoadBalanceComponent />
          <WithdrawRequestComponent />
        </div>
        {!isVerified && isUser && (
          <Alert
            className={"mt-4"}
            showIcon
            type={"warning"}
            message={"Verify Your Account"}
            description={
              <div className={"flex flex-col gap-2"}>
                <span>
                  To use our service, you must verify your account by completing
                  the KYC process. Please upload the required documents to get
                  started.
                </span>
                <MyButton
                  onClick={() => navigate(PageLinks.kyc.my)}
                  size={"middle"}
                  color={"orange"}
                  name={"Verify Now"}
                />
              </div>
            }
          />
        )}
        <div
          className={
            "mt-4 border p-5 rounded-md grid grid-cols-[auto_100px] items-center"
          }
        >
          <div className={"flex flex-col gap-4"}>
            <span className={"text-xl font-bold"}>Send a package</span>
            <span className={"text-sm"}>
              We will help you find a vendor who will deliver your package
            </span>
            <div>
              <MyButton
                iconType={AppIconType.ADD}
                onClick={() => navigate(PageLinks.shipmentRequest.create)}
                size={"middle"}
                color={"blue"}
                name={"Send Now"}
              />
            </div>
          </div>

          <img src={RequestImage} alt={"request"} className={"w-[100px]"} />
        </div>
      </div>
    </PageTemplate>
  );
}

export default DashboardPage;
