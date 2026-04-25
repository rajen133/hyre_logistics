import React, { useContext, useEffect, useRef } from "react";
import { ConsigneeContext, OptionContext, useAppContext, WalletContext } from "context";
import { MyLoader } from "components";
import { message } from "antd";
import { useAuthorization } from "hooks";
import { UserType } from "interfaces";
import { useLocation } from "react-router-dom";
import { ACCESS_REQUIREMENTS, PageLinks } from "constant";

function Init({ children }) {
  const {
    isLoading,
    isAuthenticated,
    isAuthenticating,
    handler: { getCurrentHandler, setAuthenticating, getCountHandler, getSettingsHandler },
  } = useAppContext();
  const { pathname } = useLocation();
  const { currentRole, canAccessRequirement } = useAuthorization();
  const isPublicOrderTrackPage = pathname === PageLinks.activity.waybillDetails;
  const authBootstrapRef = useRef({ getCurrentHandler, setAuthenticating });
  const {
    handlers: {
      getDeliveryTypeOptions,
      getBadgeOptions,
      getVendorOptions,
      getCouponOptions,
      getCommodityOptions,
      getDeliveryPartnerOptions,
      getCarrierOptions,
    },
  } = useContext(OptionContext);
  const { getListHandler: getConsigneeHandler } = useContext(ConsigneeContext);
  const { getMyWalletHandler } = useContext(WalletContext);

  useEffect(() => {
    authBootstrapRef.current = { getCurrentHandler, setAuthenticating };
  }, [getCurrentHandler, setAuthenticating]);

  useEffect(() => {
    (async () => {
      const { getCurrentHandler, setAuthenticating } = authBootstrapRef.current;
      if (isPublicOrderTrackPage) {
        setAuthenticating(false);
        return;
      }
      try {
        await getCurrentHandler();
      } finally {
        setAuthenticating(false);
      }
    })();
  }, [isPublicOrderTrackPage]);

  useEffect(() => {
    (async () => {
      if (!isAuthenticated) return;
      const isAdmin = currentRole === UserType.HYRE;
      const isUser = currentRole === UserType.USER;
      const isCargo = currentRole === UserType.INTERNATIONAL_CARGO_VENDOR;
      await Promise.all([
        ...(isAdmin
          ? [
              getBadgeOptions(),
              getVendorOptions(),
              getDeliveryTypeOptions(),
              getDeliveryPartnerOptions(),
              getCarrierOptions(),
              ...(canAccessRequirement(ACCESS_REQUIREMENTS.readSystemSettings)
                ? [getSettingsHandler()]
                : []),
            ]
          : isCargo
            ? [getDeliveryPartnerOptions(), getDeliveryTypeOptions(), getCarrierOptions()]
            : isUser
              ? [getConsigneeHandler()]
              : []),
        ...(canAccessRequirement(ACCESS_REQUIREMENTS.readCommodities)
          ? [getCommodityOptions()]
          : []),
        ...(canAccessRequirement(ACCESS_REQUIREMENTS.readCoupons) ? [getCouponOptions()] : []),
        getCountHandler(),
        ...(canAccessRequirement(ACCESS_REQUIREMENTS.readWallet) ? [getMyWalletHandler()] : []),
      ]);
    })();
  }, [canAccessRequirement, currentRole, getCountHandler, getMyWalletHandler, isAuthenticated]);

  return (
    <>
      {children}
      {!isPublicOrderTrackPage && (isLoading || isAuthenticating) && <MyLoader />}
      <MessagePopUp />
    </>
  );
}
const MessagePopUp = () => {
  const [messageApi, contextHolder] = message.useMessage();
  const { isError, isSuccess, error: errorMessage, successMessage, handler } = useAppContext();

  useEffect(() => {
    if (isSuccess && successMessage) {
      success();
    }
    if (isError && errorMessage) {
      error();
    }
  }, [isSuccess, isError, successMessage, errorMessage]);

  const success = () => {
    messageApi.open({
      type: "success",
      content: successMessage,
      onClose: handler.clearSuccess,
    });
  };

  const error = () => {
    messageApi.open({
      type: "error",
      content: errorMessage,
      onClose: handler.clearError,
    });
  };

  return <>{contextHolder}</>;
};

export default Init;
