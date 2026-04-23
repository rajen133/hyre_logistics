import React from "react";
import { Tooltip, message } from "antd";
import { useAuthorization } from "hooks";
import { FeatureEnum, PermissionEnum, UserType } from "interfaces";
import {
  AccessBehavior,
  AccessMatchMode,
  DEFAULT_ACCESS_DENIED_MESSAGE,
  toAccessRequirement,
} from "utils";

export interface CanAccessProps {
  children: React.ReactNode;
  userTypes?: UserType[];
  features?: FeatureEnum[];
  permissions?: PermissionEnum[];
  match?: AccessMatchMode;
  behavior?: AccessBehavior;
  fallback?: React.ReactNode;
  messageText?: string;
  className?: string;
  overlayClassName?: string;
  fullWidth?: boolean;
}

function CanAccess({
  children,
  userTypes,
  features,
  permissions,
  match = AccessMatchMode.ANY,
  behavior = AccessBehavior.HIDE,
  fallback = null,
  messageText = DEFAULT_ACCESS_DENIED_MESSAGE,
  className = "",
  overlayClassName = "",
  fullWidth = false,
}: CanAccessProps) {
  const { canAccessRbac } = useAuthorization();
  const [messageApi, contextHolder] = message.useMessage();

  const isAllowed = canAccessRbac(
    toAccessRequirement({
      userTypes,
      features,
      permissions,
      match,
    })
  );

  if (isAllowed) {
    return <>{children}</>;
  }

  if (behavior === AccessBehavior.HIDE) {
    return (
      <>
        {contextHolder}
        {fallback}
      </>
    );
  }

  const overlay = (
    <button
      type="button"
      aria-label={messageText}
      aria-disabled
      onClick={() => {
        if (behavior === AccessBehavior.CLICK_MESSAGE) {
          void messageApi.warning(messageText);
        }
      }}
      className={[
        "absolute inset-0 z-10 rounded-[inherit] border-0 bg-transparent p-0",
        behavior === AccessBehavior.DISABLED_ONLY ? "cursor-not-allowed" : "cursor-pointer",
        overlayClassName,
      ]
        .filter(Boolean)
        .join(" ")}
    />
  );

  return (
    <>
      {contextHolder}
      <div className={[fullWidth ? "w-full" : "", "relative", className].filter(Boolean).join(" ")}>
        <div aria-hidden className="h-full w-full">
          {children}
        </div>
        {behavior === AccessBehavior.DISABLED_ONLY ? (
          <Tooltip title={messageText}>{overlay}</Tooltip>
        ) : (
          overlay
        )}
      </div>
    </>
  );
}

export default CanAccess;
