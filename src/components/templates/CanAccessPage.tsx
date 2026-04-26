import React from "react";
import { useAuthorization } from "hooks";
import { AccessPolicyEnum } from "interfaces";
import AccessComponent from "./AccessComponent";

export interface CanAccessPageProps {
  children: React.ReactNode;
  requirement?: AccessPolicyEnum;
  title?: string;
  description?: string;
}

function CanAccessPage({ children, requirement, title, description }: CanAccessPageProps) {
  const { canAccessPolicy } = useAuthorization();
  const hasAccess = canAccessPolicy(requirement);

  return (
    <AccessComponent allowed={hasAccess} title={title} description={description}>
      {children}
    </AccessComponent>
  );
}

export default CanAccessPage;
