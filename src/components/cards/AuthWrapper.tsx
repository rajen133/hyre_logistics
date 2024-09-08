import React from "react";
import { useAuthorizationHook } from "hooks";
import { BusinessPermissionEnum, RoleTypeEnum } from "interfaces";
import { UnAuthorizeCard } from "components";
import { TopNavComponent } from "../../templates/component";

interface PropsInterface {
  business_permission?: BusinessPermissionEnum;
  hideChild?: boolean;
  children?: any;
  onlyFor?: RoleTypeEnum | RoleTypeEnum[];
  alsoFor?: RoleTypeEnum | RoleTypeEnum[];
  onlyShowMessage?: boolean;
}

function AuthWrapper({
  business_permission,
  hideChild = false,
  children,
  onlyFor,
  alsoFor,
  onlyShowMessage = false,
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
      <div className={"h-full "}>
        {!onlyShowMessage && <TopNavComponent />}
        <div
          className={`flex items-center h-full  justify-center rounded-md  overflow-x-scroll ${
            onlyShowMessage && "mt-11"
          }`}
        >
          <UnAuthorizeCard />
        </div>
      </div>
    );
  }
  return <></>;
}

export default AuthWrapper;
