import React from "react";
import { useAuthorization } from "hooks";
import { FeatureEnum, PermissionEnum } from "interfaces";
import { AccessMatchMode } from "utils";
import AccessComponent from "./AccessComponent";

export interface CanAccessPageProps {
  children: React.ReactNode;
  features?: FeatureEnum[];
  permissions?: PermissionEnum[];
  match?: AccessMatchMode;
  title?: string;
  description?: string;
}

function CanAccessPage({
  children,
  features,
  permissions,
  match = AccessMatchMode.ANY,
  title,
  description,
}: CanAccessPageProps) {
  const { canAccessRbac } = useAuthorization();

  const hasAccess = canAccessRbac({
    features: features ?? [],
    permissions: permissions ?? [],
    match,
  });

  return (
    <AccessComponent allowed={hasAccess} title={title} description={description}>
      {children}
    </AccessComponent>
  );
}

export default CanAccessPage;
