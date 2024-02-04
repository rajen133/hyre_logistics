import React from "react";
import { useAuthorizationHook } from "hooks";
import { PermissionEnum } from "interfaces";
import { UnAuthorizeCard } from "components";

interface PropsInterface {
  permission?: PermissionEnum;
  hideChild?: boolean;
  children?: any;
  adminOnly?: boolean;
}

function AuthWrapper({
  permission,
  hideChild = false,
  children,
  adminOnly,
}: PropsInterface) {
  const { checkHaveAccess } = useAuthorizationHook();
  const haveAccess = checkHaveAccess(permission, adminOnly);
  if (haveAccess) {
    return children;
  }
  if (!hideChild && !haveAccess) {
    return (
      <div
        className={`flex items-center justify-center h-full rounded-md  overflow-x-scroll `}
      >
        <UnAuthorizeCard />
      </div>
    );
  }
  return <></>;
}

export default AuthWrapper;
