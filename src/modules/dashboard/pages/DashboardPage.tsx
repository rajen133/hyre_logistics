import React, { useContext } from "react";
import { MyButton, PageTemplate, ViewFile, Wallet } from "components";
import { useNavigate } from "react-router-dom";
import { useAuthorization } from "hooks";
import RequestImage from "assets/request.svg";
import { AppIconType, KycStatusEnum, UserType } from "interfaces";
import { Alert } from "antd";
import { PageLinks } from "constant";
import {
  CouponComponent,
  LoadBalanceComponent,
  WithdrawRequestComponent,
} from "../components";
import { WalletContext } from "context";
import { getIconsHandler } from "utils";

function DashboardPage() {
  const navigate = useNavigate();
  const { userDetails, kycStatus, currentRole } = useAuthorization();
  const isVerified = kycStatus === KycStatusEnum.VERIFIED;
  const isUser = currentRole === UserType.USER;
  const { myWallet, isMyWalletLoading } = useContext(WalletContext);
  const NotificationIcon = getIconsHandler(AppIconType.NOTIFICATION);
  const CheckIcon = getIconsHandler(AppIconType.CHECK);

  return (
    <PageTemplate>
      <div className={"flex flex-col"}>
        <div className={"flex items-center justify-between"}>
          <div className={"flex items-center gap-4"}>
            {userDetails?.displayPicture && (
              <div className={"relative"}>
                <ViewFile
                  name={[userDetails?.displayPicture]}
                  canPreview={false}
                  className={"w-12 h-12 rounded-md object-cover"}
                />
                {isVerified && (
                  <div
                    className={
                      "absolute bottom-[-5px] right-[-5px] bg-green-500 text-white rounded-full p-1 border-2 border-white"
                    }
                  >
                    <CheckIcon className={"text-[12px]"} />
                  </div>
                )}
              </div>
            )}
            <div className={" text-lg"}>
              Hi,{" "}
              <span className={"font-bold"}>{userDetails?.name?.first}</span>
            </div>
          </div>
          <div
            onClick={() => navigate(PageLinks.notification.list)}
            className={"relative bg-gray-100 p-2 rounded-full"}
          >
            <NotificationIcon className={"text-[30px]"} />
            <div
              className={
                "absolute right-2 top-2 bg-red-600 h-3 w-3 rounded-full border border-white"
              }
            ></div>
          </div>
        </div>
        <div className={"max-w-[500px]"}>
          {/*wallet*/}
          <Wallet isMyWallet wallet={myWallet} isLoading={isMyWalletLoading} />
          {/* Balance Section */}

          <div className={"grid grid-cols-2 gap-2 mt-2"}>
            <LoadBalanceComponent />
            <WithdrawRequestComponent />
          </div>
          <CouponComponent />

          {!isVerified && isUser && (
            <Alert
              className={"mt-4"}
              showIcon
              type={"warning"}
              message={"Verify Your Account"}
              description={
                <div className={"flex flex-col gap-2"}>
                  <span>
                    To use our service, you must verify your account by
                    completing the KYC process. Please upload the required
                    documents to get started.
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
      </div>
    </PageTemplate>
  );
}

export default DashboardPage;
