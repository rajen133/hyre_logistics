import React, { useMemo } from "react";
import { CheckOutlined } from "@ant-design/icons";
import { Checkbox } from "antd";
import { Form, Formik } from "formik";
import * as yup from "yup";
import {
  FeatureEnum,
  IPermissionDefinition,
  IRole,
  IRoleFormValues,
  ISelectOption,
  PermissionFeatureKey,
  PrivilegeSlug,
  UserType,
} from "interfaces";
import { MyButton, MyInput } from "components";
import {
  getGroupedPermissionsForService,
  resolvePrivilegeDependencies,
  togglePrivilegeSelection,
} from "../permissionConfig";

export type RoleManagementScope = "hyre" | "template" | "vendor";
const HYRE_SUPER_ADMIN_SLUG = "HYRE_SUPER_ADMIN";
const PROTECTED_FEATURE_KEYS: PermissionFeatureKey[] = [
  FeatureEnum.ROLE_MANAGEMENT,
  FeatureEnum.USER_MANAGEMENT,
];

const FEATURE_LABELS: Record<string, string> = {
  dashboard: "Dashboard",
  profile: "Profile",
  role_management: "Role Management",
  user_management: "User Management",
};

const getFeatureLabel = (featureKey: string) =>
  FEATURE_LABELS[featureKey] ||
  featureKey
    .split("_")
    .filter(Boolean)
    .map((entry) => `${entry.charAt(0).toUpperCase()}${entry.slice(1)}`)
    .join(" ");

export const roleValidationSchema = yup.object().shape({
  name: yup.string().trim().required(" "),
  description: yup.string().trim(),
  privileges: yup.array().of(yup.string()).min(1, "Select at least one permission."),
});

export const getRoleFormInitialValues = (
  service: UserType.HYRE | UserType.INTERNATIONAL_CARGO_VENDOR,
  scope: RoleManagementScope,
  vendorId?: string,
  role?: Partial<IRole>
): IRoleFormValues => ({
  _id: role?._id,
  slug: role?.slug,
  name: role?.name || "",
  description: role?.description || "",
  privileges: role?.privileges || [],
  userType: service,
  vendor: scope === "vendor" ? vendorId : undefined,
  isTemplate: scope === "template",
  templateRole: role?.templateRole,
  isAssignableToNewVendors: role?.isAssignableToNewVendors || false,
  isPublishedToVendors: role?.isPublishedToVendors || false,
  applyToAllVendors: false,
});

const isProtectedHyreSuperAdminRole = (
  roleSlug: string | undefined,
  service: UserType.HYRE | UserType.INTERNATIONAL_CARGO_VENDOR
) => roleSlug === HYRE_SUPER_ADMIN_SLUG && service === UserType.HYRE;

const getFeaturePermissionSlugs = (
  permissionDefinitions: IPermissionDefinition[],
  featureKeys: PermissionFeatureKey[],
  service: UserType.HYRE | UserType.INTERNATIONAL_CARGO_VENDOR
) =>
  permissionDefinitions
    .filter(
      (permission) =>
        featureKeys.includes(permission.feature) && permission.userType.includes(service)
    )
    .map((permission) => permission.slug);

function PermissionSelector({
  service,
  permissionDefinitions,
  value,
  onChange,
  disabled,
  protectedFeatureKeys = [],
}: {
  service: UserType.HYRE | UserType.INTERNATIONAL_CARGO_VENDOR;
  permissionDefinitions: IPermissionDefinition[];
  value: PrivilegeSlug[];
  onChange(privileges: PrivilegeSlug[]): void;
  disabled?: boolean;
  protectedFeatureKeys?: PermissionFeatureKey[];
}) {
  const permissionsByFeature = useMemo(
    () => getGroupedPermissionsForService(permissionDefinitions, service),
    [permissionDefinitions, service]
  );
  const protectedPermissionSlugs = useMemo(
    () => getFeaturePermissionSlugs(permissionDefinitions, protectedFeatureKeys, service),
    [permissionDefinitions, protectedFeatureKeys, service]
  );
  const resolvedValue = useMemo(
    () =>
      protectedPermissionSlugs.length
        ? resolvePrivilegeDependencies(
            permissionDefinitions,
            Array.from(new Set([...value, ...protectedPermissionSlugs])),
            service
          )
        : value,
    [permissionDefinitions, protectedPermissionSlugs, service, value]
  );
  const availablePermissionSlugs = useMemo(
    () =>
      Object.values(permissionsByFeature)
        .flat()
        .map((permission) => permission.slug),
    [permissionsByFeature]
  );
  const selectedPermissionCount = availablePermissionSlugs.filter((permissionSlug) =>
    resolvedValue.includes(permissionSlug)
  ).length;
  const hasAllPermissions =
    availablePermissionSlugs.length > 0 &&
    availablePermissionSlugs.every((permissionSlug) => resolvedValue.includes(permissionSlug));

  const toggleFeaturePermissions = (featurePermissionSlugs: PrivilegeSlug[], checked: boolean) => {
    if (checked) {
      onChange(
        resolvePrivilegeDependencies(
          permissionDefinitions,
          Array.from(new Set([...resolvedValue, ...featurePermissionSlugs])),
          service
        )
      );
      return;
    }

    onChange(
      resolvedValue.filter(
        (permissionSlug) =>
          !featurePermissionSlugs.includes(permissionSlug) ||
          protectedPermissionSlugs.includes(permissionSlug)
      )
    );
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="text-sm font-semibold text-gray-900">Permissions</div>
          <div className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">
            {selectedPermissionCount}/{availablePermissionSlugs.length}
          </div>
        </div>
        {!disabled ? (
          <Checkbox
            checked={hasAllPermissions}
            disabled={!availablePermissionSlugs.length}
            onChange={() => toggleFeaturePermissions(availablePermissionSlugs, !hasAllPermissions)}
          >
            {hasAllPermissions ? "Deselect All" : "Select All"}
          </Checkbox>
        ) : null}
      </div>

      {Object.entries(permissionsByFeature).map(([featureKey, permissions]) => {
        if (!permissions.length) return null;
        const featurePermissionSlugs = permissions.map((permission) => permission.slug);
        const selectedFeaturePermissionCount = featurePermissionSlugs.filter((permissionSlug) =>
          resolvedValue.includes(permissionSlug)
        ).length;
        const hasAllFeaturePermissions = featurePermissionSlugs.every((permissionSlug) =>
          resolvedValue.includes(permissionSlug)
        );
        const isProtectedFeature = protectedFeatureKeys.some((entry) => entry === featureKey);

        return (
          <div
            key={featureKey}
            className={`rounded-2xl border ${
              disabled ? "border-green-100 bg-green-50/40" : "border-gray-200 bg-white"
            }`}
          >
            <div className="border-b border-gray-100 px-4 py-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="text-sm font-semibold text-gray-900">
                      {getFeatureLabel(featureKey)}
                    </div>
                    <div className="rounded-full bg-gray-100 px-2 py-0.5 text-[11px] font-medium text-gray-600">
                      {selectedFeaturePermissionCount}/{featurePermissionSlugs.length}
                    </div>
                  </div>
                  <div className="text-xs text-gray-500">
                    Permissions are resolved automatically with required dependencies.
                  </div>
                </div>
                {!disabled ? (
                  <Checkbox
                    checked={hasAllFeaturePermissions}
                    disabled={isProtectedFeature}
                    onChange={() => {
                      if (isProtectedFeature) return;
                      toggleFeaturePermissions(featurePermissionSlugs, !hasAllFeaturePermissions);
                    }}
                  >
                    {hasAllFeaturePermissions ? "Deselect All" : "Select All"}
                  </Checkbox>
                ) : null}
              </div>
            </div>

            <div className="grid gap-3 p-4 md:grid-cols-2">
              {permissions.map((permission) => {
                const checked = resolvedValue.includes(permission.slug);
                const isProtectedPermission = protectedPermissionSlugs.includes(permission.slug);
                const impliedBy = permissionDefinitions.filter(
                  (entry) =>
                    resolvedValue.includes(entry.slug) &&
                    (entry.implies || []).includes(permission.slug)
                );

                return disabled ? (
                  <div
                    key={permission.slug}
                    className={`flex gap-3 rounded-xl border p-3 ${
                      checked ? "border-green-200 bg-white" : "border-gray-200 bg-gray-50/80"
                    }`}
                  >
                    <div className="flex w-5 shrink-0 items-start pt-0.5">
                      {checked ? <CheckOutlined className="text-green-600" /> : null}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium text-gray-900">{permission.name}</div>
                      <div className="text-xs leading-5 text-gray-500">
                        {permission.description}
                      </div>
                      {permission.implies?.length ? (
                        <div className="mt-2 text-[11px] text-gray-500">
                          Includes:{" "}
                          {permission.implies
                            .map(
                              (entry) =>
                                permissionDefinitions.find((item) => item.slug === entry)?.name ||
                                entry
                            )
                            .join(", ")}
                        </div>
                      ) : null}
                      {impliedBy.length ? (
                        <div className="mt-2 text-[11px] text-blue-700">
                          Required by: {impliedBy.map((entry) => entry.name).join(", ")}
                        </div>
                      ) : null}
                    </div>
                  </div>
                ) : (
                  <label
                    key={permission.slug}
                    className={`flex cursor-pointer gap-3 rounded-xl border p-3 transition ${
                      checked ? "border-blue-200 bg-blue-50" : "border-gray-200 bg-gray-50"
                    }`}
                  >
                    <Checkbox
                      checked={checked}
                      disabled={isProtectedPermission}
                      onChange={(event) => {
                        if (isProtectedPermission) return;
                        onChange(
                          togglePrivilegeSelection(
                            permissionDefinitions,
                            resolvedValue,
                            permission.slug,
                            event.target.checked,
                            service
                          )
                        );
                      }}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium text-gray-900">{permission.name}</div>
                      <div className="text-xs leading-5 text-gray-500">
                        {permission.description}
                      </div>
                      {permission.implies?.length ? (
                        <div className="mt-2 text-[11px] text-gray-500">
                          Includes:{" "}
                          {permission.implies
                            .map(
                              (entry) =>
                                permissionDefinitions.find((item) => item.slug === entry)?.name ||
                                entry
                            )
                            .join(", ")}
                        </div>
                      ) : null}
                      {impliedBy.length ? (
                        <div className="mt-2 text-[11px] text-blue-700">
                          Required by: {impliedBy.map((entry) => entry.name).join(", ")}
                        </div>
                      ) : null}
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function RoleEditorForm({
  initialValues,
  onSubmit,
  onCancel,
  service,
  permissionDefinitions,
  scope,
  isReadOnly,
  submitLabel,
  templates = [],
  allowTemplateImport = false,
}: {
  initialValues: IRoleFormValues;
  onSubmit(values: IRoleFormValues): Promise<void>;
  onCancel(): void;
  service: UserType.HYRE | UserType.INTERNATIONAL_CARGO_VENDOR;
  permissionDefinitions: IPermissionDefinition[];
  scope: RoleManagementScope;
  isReadOnly?: boolean;
  submitLabel?: string;
  templates?: IRole[];
  allowTemplateImport?: boolean;
}) {
  const templateOptions = useMemo<ISelectOption[]>(
    () =>
      templates.map((template) => ({
        label: template.name,
        value: template._id,
      })),
    [templates]
  );
  const isProtectedHyreSuperAdmin = isProtectedHyreSuperAdminRole(initialValues.slug, service);
  const protectedFeatureKeys = isProtectedHyreSuperAdmin ? PROTECTED_FEATURE_KEYS : [];

  return (
    <Formik
      enableReinitialize
      initialValues={initialValues}
      validationSchema={roleValidationSchema}
      onSubmit={onSubmit}
    >
      {({ values, setFieldValue }) => {
        const selectedTemplate = templates.find((item) => item._id === values.templateRole);
        const protectedPermissionSlugs = getFeaturePermissionSlugs(
          permissionDefinitions,
          protectedFeatureKeys,
          service
        );

        return (
          <Form className="mx-auto flex w-full max-w-5xl flex-col gap-5">
            {allowTemplateImport &&
            scope === "vendor" &&
            service === UserType.INTERNATIONAL_CARGO_VENDOR &&
            templateOptions.length ? (
              <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4">
                <div className="grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                  <MyInput
                    name="templateRole"
                    label="Import Template"
                    inputType="select"
                    options={[{ label: "Start from scratch", value: "" }, ...templateOptions]}
                    placeholder="Optionally import a template"
                    disabled={isReadOnly}
                    onChange={(nextValue) => {
                      const template = templates.find((item) => item._id === nextValue);
                      void setFieldValue("templateRole", nextValue || "");
                      void setFieldValue("name", template?.name || "");
                      void setFieldValue("description", template?.description || "");
                      void setFieldValue("privileges", template?.privileges || []);
                    }}
                  />
                  <div className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-xs leading-5 text-gray-600">
                    {selectedTemplate
                      ? selectedTemplate.description || "No description added for this template."
                      : "Pick a Hyre-managed template to prefill permissions, or leave it empty to create a fully custom vendor role."}
                  </div>
                </div>
              </div>
            ) : null}

            <div className="flex flex-col gap-4">
              <MyInput
                name="name"
                label="Role Name"
                placeholder="Eg: Operations Manager"
                isRequired
                disabled={isReadOnly}
              />
              <MyInput
                name="description"
                label="Description"
                placeholder="Short summary of what this role can manage"
                inputType="text-area"
                disabled={isReadOnly}
              />
            </div>

            {!isReadOnly &&
            scope === "template" &&
            service === UserType.INTERNATIONAL_CARGO_VENDOR ? (
              <div className="rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3">
                <label className="flex items-start gap-3">
                  <Checkbox
                    checked={values.isAssignableToNewVendors}
                    disabled={isReadOnly}
                    onChange={(event) => {
                      void setFieldValue("isAssignableToNewVendors", event.target.checked);
                    }}
                  />
                  <div>
                    <div className="text-sm font-medium text-gray-900">
                      Available for new vendors
                    </div>
                    <div className="text-xs leading-5 text-gray-500">
                      When enabled, every newly created vendor workspace receives a clone of this
                      template in its vendor space.
                    </div>
                  </div>
                </label>
              </div>
            ) : null}

            {!isReadOnly && isProtectedHyreSuperAdmin ? (
              <div className="rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-900">
                Role Management and User Management stay enabled for this role.
              </div>
            ) : null}

            <PermissionSelector
              service={service}
              permissionDefinitions={permissionDefinitions}
              value={values.privileges}
              disabled={isReadOnly}
              protectedFeatureKeys={protectedFeatureKeys}
              onChange={(nextValue) => {
                void setFieldValue(
                  "privileges",
                  resolvePrivilegeDependencies(
                    permissionDefinitions,
                    Array.from(new Set([...nextValue, ...protectedPermissionSlugs])),
                    service
                  )
                );
              }}
            />

            <div className="flex justify-end gap-2 border-t pt-4">
              <MyButton variant="outlined" name="Cancel" onClick={onCancel} />
              {!isReadOnly ? (
                <MyButton
                  htmlType="submit"
                  name={submitLabel || (initialValues._id ? "Save Changes" : "Create")}
                />
              ) : null}
            </div>
          </Form>
        );
      }}
    </Formik>
  );
}
