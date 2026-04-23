import React from "react";
import { UserType } from "interfaces";
import { useAuthorization } from "hooks";

function AccessComponent({
  allowed,
  accessBy,
  title = "Access Denied",
  description = "You don't have permission to access this page.",
  children,
}: {
  children: React.ReactNode;
  accessBy?: UserType[];
  allowed?: boolean;
  title?: string;
  description?: string;
}) {
  const { canAccess } = useAuthorization();
  const hasAccess = typeof allowed === "boolean" ? allowed : canAccess(accessBy ?? []);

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
