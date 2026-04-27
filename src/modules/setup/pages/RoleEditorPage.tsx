import React, { useContext, useEffect, useMemo, useState } from "react";
import { Alert } from "antd";
import { PageTemplate } from "components";
import { ApiUrl, PageLinks } from "constant";
import {
  AccessPolicyEnum,
  QueryNames,
  UserType,
  IPermissionDefinition,
  IRole,
  ParamsNames,
} from "interfaces";
import { useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { Api } from "services";
import { useAuthorization } from "hooks";
import RoleEditorForm, {
  RoleManagementScope,
  getRoleFormInitialValues,
} from "modules/access-control/components/RoleEditorForm";
import { RoleContext } from "../context";

const getValidScope = (value: string | null): RoleManagementScope => {
  if (value === "vendor" || value === "template" || value === "hyre") {
    return value;
  }
  return "hyre";
};

const getValidService = (
  value: string | null,
  scope: RoleManagementScope
): UserType.HYRE | UserType.INTERNATIONAL_CARGO_VENDOR => {
  if (value === UserType.HYRE || value === UserType.INTERNATIONAL_CARGO_VENDOR) {
    return value;
  }
  return scope === "hyre" ? UserType.HYRE : UserType.INTERNATIONAL_CARGO_VENDOR;
};

function RoleEditorPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const params = useParams();
  const [searchParams] = useSearchParams();
  const api = useMemo(() => Api(), []);
  const { canAccessRequirement, isAdmin } = useAuthorization();
  const roleContext = useContext(RoleContext);
  const [permissionDefinitions, setPermissionDefinitions] = useState<IPermissionDefinition[]>([]);
  const [templates, setTemplates] = useState<IRole[]>([]);
  const [role, setRole] = useState<IRole | null>(null);

  const scope = getValidScope(searchParams.get("scope"));
  const service = getValidService(searchParams.get("service"), scope);
  const vendorId = searchParams.get("vendorID") || undefined;
  const returnUrl = searchParams.get(QueryNames.RETURN_URL) || PageLinks.setup.roles;
  const roleId = params[ParamsNames.ID];
  const isCreateMode = location.pathname.endsWith("/create");
  const isEditMode = location.pathname.includes("/roles/edit/");
  const isViewMode = location.pathname.includes("/roles/view/");
  const canReadRoles = canAccessRequirement(AccessPolicyEnum.READ_ROLES);
  const isReadOnly =
    isViewMode || (!isAdmin && role?.isMutable === false && role?.slug !== "HYRE_SUPER_ADMIN");

  const pageMeta = useMemo(() => {
    if (isViewMode) {
      return {
        title: "View Role",
        helperText: "Review role details and resolved permissions for this workspace.",
      };
    }
    if (isEditMode) {
      return {
        title: "Edit Role",
        helperText: "Update the role details and adjust the allowed permissions.",
      };
    }
    if (scope === "template") {
      return {
        title: "Create Role Template",
        helperText:
          "Templates stay Hyre-controlled and can be published for new vendors or imported into vendor workspaces later.",
      };
    }
    if (scope === "vendor") {
      return {
        title: "Create Vendor Role",
        helperText:
          "Create a vendor-specific role from scratch or import a Hyre-managed template and adjust it for this workspace.",
      };
    }
    return {
      title: "Create Hyre Role",
      helperText:
        "Hyre roles become available in Hyre user management, so new internal users can be assigned to them directly.",
    };
  }, [isEditMode, isViewMode, scope]);

  useEffect(() => {
    if (!canReadRoles) return;
    void (async () => {
      const res = (await api.getApi(ApiUrl.role.get_permissions, {
        userType: service,
      })) as { data?: unknown };
      setPermissionDefinitions(
        Array.isArray(res?.data) ? (res.data as IPermissionDefinition[]) : []
      );
    })();
  }, [api, canReadRoles, service]);

  useEffect(() => {
    if (!canReadRoles) return;
    if (isCreateMode || !roleId) {
      setRole(null);
      return;
    }

    void (async () => {
      const res = (await api.getApi(ApiUrl.role.get_details(roleId))) as { data?: unknown };
      setRole(res?.data && typeof res.data === "object" ? (res.data as IRole) : null);
    })();
  }, [api, canReadRoles, isCreateMode, roleId]);

  useEffect(() => {
    if (!canReadRoles) return;
    if (scope !== "vendor" || service !== UserType.INTERNATIONAL_CARGO_VENDOR) {
      setTemplates([]);
      return;
    }

    void (async () => {
      const res = (await api.getApi(ApiUrl.role.get_lists, {
        page: 1,
        pageSize: 100,
        userType: service,
        isTemplate: true,
        includeUserCount: false,
      })) as { data?: { docs?: unknown } };
      const docs = res?.data?.docs;
      setTemplates(
        Array.isArray(docs)
          ? docs.filter((item): item is IRole => {
              if (!item || typeof item !== "object") return false;
              return (item as { isActive?: boolean }).isActive !== false;
            })
          : []
      );
    })();
  }, [api, canReadRoles, scope, service]);

  const showVendorGuard = scope === "vendor" && !vendorId;

  return (
    <PageTemplate backLink={returnUrl} title={pageMeta.title}>
      <div className="flex flex-col gap-5">
        <div className="text-sm text-gray-500">{pageMeta.helperText}</div>

        {showVendorGuard ? (
          <Alert
            type="warning"
            showIcon
            message="Vendor workspace is required to create a vendor role."
          />
        ) : (
          <div className="rounded-3xl border border-gray-200 bg-white p-6">
            {!isCreateMode && roleId && !role ? (
              <div className="text-sm text-gray-500">Loading role...</div>
            ) : (
              <RoleEditorForm
                initialValues={getRoleFormInitialValues(
                  service,
                  scope,
                  vendorId,
                  role || undefined
                )}
                onCancel={() => navigate(returnUrl)}
                onSubmit={async (values) => {
                  await roleContext.editHandler?.(values, {
                    onSuccess: async () => {
                      navigate(returnUrl);
                    },
                  });
                }}
                service={service}
                scope={scope}
                permissionDefinitions={permissionDefinitions}
                isReadOnly={isReadOnly}
                templates={templates}
                allowTemplateImport={scope === "vendor"}
              />
            )}
          </div>
        )}
      </div>
    </PageTemplate>
  );
}

export default RoleEditorPage;
