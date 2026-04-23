import React, { useMemo } from "react";
import { Checkbox } from "antd";
import { Form, Formik } from "formik";
import * as yup from "yup";
import {
  IPermissionDefinition,
  IRole,
  IRoleFormValues,
  ISelectOption,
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

function PermissionSelector({
  service,
  permissionDefinitions,
  value,
  onChange,
  disabled,
}: {
  service: UserType.HYRE | UserType.INTERNATIONAL_CARGO_VENDOR;
  permissionDefinitions: IPermissionDefinition[];
  value: PrivilegeSlug[];
  onChange(privileges: PrivilegeSlug[]): void;
  disabled?: boolean;
}) {
  const permissionsByFeature = useMemo(
    () => getGroupedPermissionsForService(permissionDefinitions, service),
    [permissionDefinitions, service]
  );
  const availablePermissionSlugs = useMemo(
    () =>
      Object.values(permissionsByFeature)
        .flat()
        .map((permission) => permission.slug),
    [permissionsByFeature]
  );
  const hasAllPermissions =
    availablePermissionSlugs.length > 0 &&
    availablePermissionSlugs.every((permissionSlug) => value.includes(permissionSlug));

  const toggleFeaturePermissions = (featurePermissionSlugs: PrivilegeSlug[], checked: boolean) => {
    if (checked) {
      onChange(
        resolvePrivilegeDependencies(
          permissionDefinitions,
          Array.from(new Set([...value, ...featurePermissionSlugs])),
          service
        )
      );
      return;
    }

    onChange(value.filter((permissionSlug) => !featurePermissionSlugs.includes(permissionSlug)));
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <div className="text-sm font-semibold text-gray-900">Permissions</div>
        <Checkbox
          checked={hasAllPermissions}
          disabled={disabled || !availablePermissionSlugs.length}
          onChange={() => toggleFeaturePermissions(availablePermissionSlugs, !hasAllPermissions)}
        >
          {hasAllPermissions ? "Deselect All" : "Select All"}
        </Checkbox>
      </div>

      {Object.entries(permissionsByFeature).map(([featureKey, permissions]) => {
        if (!permissions.length) return null;
        const featurePermissionSlugs = permissions.map((permission) => permission.slug);
        const hasAllFeaturePermissions = featurePermissionSlugs.every((permissionSlug) =>
          value.includes(permissionSlug)
        );

        return (
          <div key={featureKey} className="rounded-2xl border border-gray-200 bg-white">
            <div className="border-b border-gray-100 px-4 py-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-gray-900">
                    {getFeatureLabel(featureKey)}
                  </div>
                  <div className="text-xs text-gray-500">
                    Permissions are resolved automatically with required dependencies.
                  </div>
                </div>
                <Checkbox
                  checked={hasAllFeaturePermissions}
                  disabled={disabled}
                  onChange={() =>
                    toggleFeaturePermissions(featurePermissionSlugs, !hasAllFeaturePermissions)
                  }
                >
                  {hasAllFeaturePermissions ? "Deselect All" : "Select All"}
                </Checkbox>
              </div>
            </div>

            <div className="grid gap-3 p-4 md:grid-cols-2">
              {permissions.map((permission) => {
                const checked = value.includes(permission.slug);
                const impliedBy = permissionDefinitions.filter(
                  (entry) =>
                    value.includes(entry.slug) && (entry.implies || []).includes(permission.slug)
                );

                return (
                  <label
                    key={permission.slug}
                    className={`flex cursor-pointer gap-3 rounded-xl border p-3 transition ${
                      checked ? "border-blue-200 bg-blue-50" : "border-gray-200 bg-gray-50"
                    } ${disabled ? "cursor-not-allowed opacity-70" : ""}`}
                  >
                    <Checkbox
                      checked={checked}
                      disabled={disabled}
                      onChange={(event) => {
                        onChange(
                          togglePrivilegeSelection(
                            permissionDefinitions,
                            value,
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

  return (
    <Formik
      enableReinitialize
      initialValues={initialValues}
      validationSchema={roleValidationSchema}
      onSubmit={onSubmit}
    >
      {({ values, setFieldValue }) => {
        const selectedTemplate = templates.find((item) => item._id === values.templateRole);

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
                      setFieldValue("templateRole", nextValue || "");
                      setFieldValue("name", template?.name || "");
                      setFieldValue("description", template?.description || "");
                      setFieldValue("privileges", template?.privileges || []);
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

            {scope === "template" && service === UserType.INTERNATIONAL_CARGO_VENDOR ? (
              <div className="rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3">
                <label className="flex items-start gap-3">
                  <Checkbox
                    checked={values.isAssignableToNewVendors}
                    disabled={isReadOnly}
                    onChange={(event) =>
                      setFieldValue("isAssignableToNewVendors", event.target.checked)
                    }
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

            <PermissionSelector
              service={service}
              permissionDefinitions={permissionDefinitions}
              value={values.privileges}
              disabled={isReadOnly}
              onChange={(nextValue) => {
                setFieldValue(
                  "privileges",
                  resolvePrivilegeDependencies(permissionDefinitions, nextValue, service)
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
