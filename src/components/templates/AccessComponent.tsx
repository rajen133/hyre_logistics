import React from "react";
import { AccessPolicyEnum, FeatureEnum, PermissionEnum, UserType } from "interfaces";
import { useAuthorization } from "hooks";
import { AccessMatchMode, toAccessRequirement, type AccessRequirementLike } from "utils";

function AccessComponent({
  allowed,
  accessBy,
  userTypes,
  features,
  permissions,
  requirement,
  match = AccessMatchMode.ANY,
  title = "Access Denied",
  description = "You don't have permission to access this page.",
  children,
}: {
  children: React.ReactNode;
  accessBy?: UserType[];
  userTypes?: UserType[];
  features?: FeatureEnum[];
  permissions?: PermissionEnum[];
  requirement?: AccessRequirementLike | AccessPolicyEnum;
  match?: AccessMatchMode;
  allowed?: boolean;
  title?: string;
  description?: string;
}) {
  const { canAccessRbac } = useAuthorization();
  const hasAccess =
    typeof allowed === "boolean"
      ? allowed
      : canAccessRbac(
          requirement ??
            toAccessRequirement(
              {
                userTypes,
                features,
                permissions,
                match,
              },
              accessBy
            )
        );

  if (!hasAccess) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <div className="text-center">
          <h1 className="text-7xl font-extrabold text-red-500">403</h1>
          <p className="mt-4 text-2xl font-semibold text-gray-800">{title}</p>
          <p className="mt-2 text-gray-500">{description}</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

export default AccessComponent;
