import React, { useContext, useEffect, useRef } from "react";
import { ConsigneeContext, OptionContext, useAppContext, WalletContext } from "context";
import { MyLoader } from "components";
import { message } from "antd";
import { PermissionEnum, UserType } from "interfaces";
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
  const currentRole = userDetails?.userType;
  const userPrivileges = userDetails?.role?.privileges ?? [];
  const permissionKey = [...new Set(userPrivileges)].filter(Boolean).sort().join("|");
  const bootstrapKey = [userDetails?._id, currentRole, permissionKey].filter(Boolean).join(":");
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
  const { getListHandler: getConsigneeHandler } = useContext(ConsigneeContext);
  const { getMyWalletHandler } = useContext(WalletContext);
  const bootstrapHandlersRef = useRef({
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
      getConsigneeHandler,
      getDeliveryPartnerOptions,
      getDeliveryTypeOptions,
      getMyWalletHandler,
      getSettingsHandler,
      getVendorOptions,
    };
  }, [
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
  ]);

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
      if (!isAuthenticated || !bootstrapKey) {
        appBootstrapKeyRef.current = null;
        return;
      }
      if (appBootstrapKeyRef.current === bootstrapKey) return;
      appBootstrapKeyRef.current = bootstrapKey;

      const privileges = new Set(userPrivileges as PermissionEnum[]);
      const hasPermission = (permission: PermissionEnum) => privileges.has(permission);
      const isAdmin = currentRole === UserType.HYRE;
      const isUser = currentRole === UserType.USER;
      const isVendor =
        currentRole === UserType.INTERNATIONAL_CARGO_VENDOR ||
        currentRole === UserType.DOMESTIC_LOGISTIC_VENDOR;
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

      if (isAdmin) {
        if (hasPermission(PermissionEnum.READ_BADGES)) tasks.push(getBadgeOptions());
        if (hasPermission(PermissionEnum.READ_VENDORS)) {
          tasks.push(getVendorOptions(), getDeliveryPartnerOptions());
        }
        if (hasPermission(PermissionEnum.READ_DELIVERY_TYPES)) tasks.push(getDeliveryTypeOptions());
        if (hasPermission(PermissionEnum.READ_CARRIERS)) tasks.push(getCarrierOptions());
        if (hasPermission(PermissionEnum.READ_SYSTEM_SETTINGS)) tasks.push(getSettingsHandler());
        if (hasPermission(PermissionEnum.READ_COMMODITIES)) tasks.push(getCommodityOptions());
        if (hasPermission(PermissionEnum.READ_COUPONS)) tasks.push(getCouponOptions());
        if (hasPermission(PermissionEnum.READ_NOTIFICATIONS)) tasks.push(getCountHandler());
        if (hasPermission(PermissionEnum.READ_WALLET)) tasks.push(getMyWalletHandler());
      } else if (isVendor) {
        tasks.push(getDeliveryPartnerOptions());
      } else if (isUser) {
        tasks.push(getConsigneeHandler());
        if (hasPermission(PermissionEnum.READ_NOTIFICATIONS)) tasks.push(getCountHandler());
        if (hasPermission(PermissionEnum.READ_WALLET)) tasks.push(getMyWalletHandler());
      }

      await Promise.allSettled(tasks);
    })();
  }, [bootstrapKey, currentRole, isAuthenticated, permissionKey]);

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
