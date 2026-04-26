import React from "react";
import { useAuthorization } from "hooks";
import { AccessPolicyEnum, FeatureEnum, PermissionEnum, UserType } from "interfaces";
import { AccessMatchMode, toAccessRequirement, type AccessRequirementLike } from "utils";
import AccessComponent from "./AccessComponent";

export interface CanAccessPageProps {
  children: React.ReactNode;
  userTypes?: UserType[];
  features?: FeatureEnum[];
  permissions?: PermissionEnum[];
  requirement?: AccessRequirementLike | AccessPolicyEnum;
  match?: AccessMatchMode;
  title?: string;
  description?: string;
}

function CanAccessPage({
  children,
  userTypes,
  features,
  permissions,
  requirement,
  match = AccessMatchMode.ANY,
  title,
  description,
}: CanAccessPageProps) {
  const { canAccessRbac } = useAuthorization();

  const hasAccess = canAccessRbac(
    requirement ??
      toAccessRequirement({
        userTypes,
        features,
        permissions,
        match,
      })
  );

  return (
    <AccessComponent allowed={hasAccess} title={title} description={description}>
      {children}
    </AccessComponent>
  );
}

export default CanAccessPage;
