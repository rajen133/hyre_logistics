import React, { useContext, useEffect, useRef } from "react";
import { ConsigneeContext, OptionContext, useAppContext, WalletContext } from "context";
import { MyLoader } from "components";
import { message } from "antd";
import { AccessPolicyEnum } from "interfaces";
import { useLocation } from "react-router-dom";
import { PageLinks } from "constant";

function Init({ children }) {
  const {
    isLoading,
    isAuthenticated,
    isAuthenticating,
    userDetails,
    handler: { getCurrentHandler, setAuthenticating, getCountHandler, getSettingsHandler },
  } = useAppContext();
  const { pathname } = useLocation();
  const accessPolicyKey = Object.entries(userDetails?.accessPolicies ?? {})
    .filter(([, allowed]) => allowed)
    .map(([policy]) => policy)
    .sort()
    .join("|");
  const bootstrapKey = [userDetails?._id, accessPolicyKey].filter(Boolean).join(":");
  const isPublicOrderTrackPage = pathname === PageLinks.activity.waybillDetails;
  const authBootstrapRef = useRef({ getCurrentHandler, setAuthenticating });
  const appBootstrapKeyRef = useRef<string | null>(null);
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
  const consigneeContext = useContext(ConsigneeContext);
  const walletContext = useContext(WalletContext);
  const bootstrapHandlersRef = useRef({
    getBadgeOptions,
    getCarrierOptions,
    getCommodityOptions,
    getCouponOptions,
    getCountHandler,
    getConsigneeHandler: () => consigneeContext.getListHandler(),
    getDeliveryPartnerOptions,
    getDeliveryTypeOptions,
    getMyWalletHandler: () => walletContext.getMyWalletHandler(),
    getSettingsHandler,
    getVendorOptions,
  });

  useEffect(() => {
    authBootstrapRef.current = { getCurrentHandler, setAuthenticating };
  }, [getCurrentHandler, setAuthenticating]);

  useEffect(() => {
    bootstrapHandlersRef.current = {
      getBadgeOptions,
      getCarrierOptions,
      getCommodityOptions,
      getCouponOptions,
      getCountHandler,
      getConsigneeHandler: () => consigneeContext.getListHandler(),
      getDeliveryPartnerOptions,
      getDeliveryTypeOptions,
      getMyWalletHandler: () => walletContext.getMyWalletHandler(),
      getSettingsHandler,
      getVendorOptions,
    };
  }, [
    getBadgeOptions,
    getCarrierOptions,
    getCommodityOptions,
    getCouponOptions,
    getCountHandler,
    getDeliveryPartnerOptions,
    getDeliveryTypeOptions,
    getSettingsHandler,
    getVendorOptions,
    consigneeContext,
    walletContext,
  ]);

  useEffect(() => {
    void (async () => {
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
    void (async () => {
      if (!isAuthenticated || !bootstrapKey) {
        appBootstrapKeyRef.current = null;
        return;
      }
      if (appBootstrapKeyRef.current === bootstrapKey) return;
      appBootstrapKeyRef.current = bootstrapKey;

      const hasAccessPolicy = (policy: AccessPolicyEnum) =>
        Boolean(userDetails?.accessPolicies?.[policy]);
      const {
        getBadgeOptions,
        getCarrierOptions,
        getCommodityOptions,
        getCouponOptions,
        getCountHandler,
        getConsigneeHandler,
        getDeliveryPartnerOptions,
        getDeliveryTypeOptions,
        getMyWalletHandler,
        getSettingsHandler,
        getVendorOptions,
      } = bootstrapHandlersRef.current;

      const tasks: Promise<void>[] = [];

      if (hasAccessPolicy(AccessPolicyEnum.ADMIN_ONLY)) {
        if (hasAccessPolicy(AccessPolicyEnum.BADGE)) tasks.push(getBadgeOptions());
        if (hasAccessPolicy(AccessPolicyEnum.VENDOR_MANAGEMENT)) {
          tasks.push(getVendorOptions(), getDeliveryPartnerOptions());
        }
        if (hasAccessPolicy(AccessPolicyEnum.DELIVERY_TYPE)) tasks.push(getDeliveryTypeOptions());
        if (hasAccessPolicy(AccessPolicyEnum.CARRIER)) tasks.push(getCarrierOptions());
        if (hasAccessPolicy(AccessPolicyEnum.READ_SYSTEM_SETTINGS))
          tasks.push(getSettingsHandler());
        if (hasAccessPolicy(AccessPolicyEnum.READ_COMMODITIES)) tasks.push(getCommodityOptions());
        if (hasAccessPolicy(AccessPolicyEnum.READ_COUPONS)) tasks.push(getCouponOptions());
        if (hasAccessPolicy(AccessPolicyEnum.READ_NOTIFICATIONS)) tasks.push(getCountHandler());
        if (hasAccessPolicy(AccessPolicyEnum.READ_WALLET)) tasks.push(getMyWalletHandler());
      } else if (hasAccessPolicy(AccessPolicyEnum.VENDOR_ONLY)) {
        tasks.push(getDeliveryPartnerOptions());
      } else if (hasAccessPolicy(AccessPolicyEnum.USER_ONLY)) {
        tasks.push(getConsigneeHandler());
        if (hasAccessPolicy(AccessPolicyEnum.READ_NOTIFICATIONS)) tasks.push(getCountHandler());
        if (hasAccessPolicy(AccessPolicyEnum.READ_WALLET)) tasks.push(getMyWalletHandler());
      }

      await Promise.allSettled(tasks);
    })();
  }, [accessPolicyKey, bootstrapKey, isAuthenticated, userDetails?.accessPolicies]);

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
  const lastSuccessMessageRef = useRef<string | null>(null);
  const lastErrorMessageRef = useRef<string | null>(null);

  useEffect(() => {
    if (isSuccess && successMessage && lastSuccessMessageRef.current !== successMessage) {
      lastSuccessMessageRef.current = successMessage;
      void messageApi.open({
        key: "global-success",
        type: "success",
        content: successMessage,
        onClose: () => {
          if (lastSuccessMessageRef.current === successMessage) {
            lastSuccessMessageRef.current = null;
          }
        },
      });
      handler.clearSuccess();
    }
    if (isError && errorMessage && lastErrorMessageRef.current !== errorMessage) {
      lastErrorMessageRef.current = errorMessage;
      void messageApi.open({
        key: "global-error",
        type: "error",
        content: errorMessage,
        onClose: () => {
          if (lastErrorMessageRef.current === errorMessage) {
            lastErrorMessageRef.current = null;
          }
        },
      });
      handler.clearError();
    }
  }, [errorMessage, handler, isError, isSuccess, messageApi, successMessage]);

  return <>{contextHolder}</>;
};

export default Init;
