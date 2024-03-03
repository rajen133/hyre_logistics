import React from "react";
import { useAuthorizationHook } from "hooks";
import { BusinessPermissionEnum, RoleTypeEnum } from "interfaces";
import { UnAuthorizeCard } from "components";

interface PropsInterface {
  business_permission?: BusinessPermissionEnum;
  hideChild?: boolean;
  children?: any;
  onlyFor?: RoleTypeEnum | RoleTypeEnum[];
  alsoFor?: RoleTypeEnum | RoleTypeEnum[];
}

function AuthWrapper({
  business_permission,
  hideChild = false,
  children,
  onlyFor,
  alsoFor,
}: PropsInterface) {
  const { checkHaveAccess } = useAuthorizationHook();
  const haveAccess = checkHaveAccess(
    business_permission,
    onlyFor,
    "business_level_permission",
    alsoFor,
  );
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
