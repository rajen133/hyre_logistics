import React, { useContext, useEffect, useMemo, useState } from "react";
import { Alert } from "antd";
import { PageTemplate } from "components";
import { ACCESS_REQUIREMENTS, ApiUrl, PageLinks } from "constant";
import { QueryNames, UserType, IPermissionDefinition, IRole } from "interfaces";
import { useNavigate, useSearchParams } from "react-router-dom";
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
  const [searchParams] = useSearchParams();
  const { getApi } = Api();
  const { canAccessRequirement } = useAuthorization();
  const { editHandler } = useContext(RoleContext);
  const [permissionDefinitions, setPermissionDefinitions] = useState<IPermissionDefinition[]>([]);
  const [templates, setTemplates] = useState<IRole[]>([]);

  const scope = getValidScope(searchParams.get("scope"));
  const service = getValidService(searchParams.get("service"), scope);
  const vendorId = searchParams.get("vendorID") || undefined;
  const returnUrl = searchParams.get(QueryNames.RETURN_URL) || PageLinks.setup.roles;
  const canReadRoles = canAccessRequirement(ACCESS_REQUIREMENTS.readRoles);

  const pageMeta = useMemo(() => {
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
  }, [scope]);

  useEffect(() => {
    if (!canReadRoles) return;
    void (async () => {
      const res = await getApi(ApiUrl.role.get_permissions, { userType: service });
      setPermissionDefinitions(res?.data || []);
    })();
  }, [canReadRoles, service]);

  useEffect(() => {
    if (!canReadRoles) return;
    if (scope !== "vendor" || service !== UserType.INTERNATIONAL_CARGO_VENDOR) {
      setTemplates([]);
      return;
    }

    void (async () => {
      const res = await getApi(ApiUrl.role.get_lists, {
        page: 1,
        pageSize: 100,
        userType: service,
        isTemplate: true,
        includeUserCount: false,
      });
      setTemplates((res?.data?.docs || []).filter((item: IRole) => item.isActive !== false));
    })();
  }, [canReadRoles, scope, service]);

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
            <RoleEditorForm
              initialValues={getRoleFormInitialValues(service, scope, vendorId)}
              onCancel={() => navigate(returnUrl)}
              onSubmit={async (values) => {
                await editHandler?.(values as any, {
                  onSuccess: async () => {
                    navigate(returnUrl);
                  },
                });
              }}
              service={service}
              scope={scope}
              permissionDefinitions={permissionDefinitions}
              templates={templates}
              allowTemplateImport={scope === "vendor"}
            />
          </div>
        )}
      </div>
    </PageTemplate>
  );
}

export default RoleEditorPage;
