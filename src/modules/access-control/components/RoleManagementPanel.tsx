import React, { useContext, useEffect, useMemo, useState } from "react";
import { Checkbox, Input, Tag } from "antd";
import { Form, Formik } from "formik";
import * as yup from "yup";
import {
  AppIconType,
  IPermissionDefinition,
  IRole,
  IRoleFormValues,
  ISelectOption,
  ITableColumns,
  PrivilegeSlug,
  QueryNames,
  UserType,
} from "interfaces";
import { MyButton, MyConfirm, MyInput, MyModal, MyMoreOption, MyTable } from "components";
import { ApiUrl, PAGE_SIZE_OPTIONS } from "constant";
import { Api } from "services";
import { RoleContext } from "modules/setup/context";
import { usePaginationQuery, useSearchQuery } from "hooks";
import {
  getGroupedPermissionsForService,
  resolvePrivilegeDependencies,
  togglePrivilegeSelection,
} from "../permissionConfig";

type RoleManagementScope = "hyre" | "template" | "vendor";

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

const roleValidationSchema = yup.object().shape({
  name: yup.string().trim().required(" "),
  description: yup.string().trim(),
  privileges: yup.array().of(yup.string()).min(1, "Select at least one permission."),
});

const getRoleFormInitialValues = (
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

  return (
    <div className="flex flex-col gap-4">
      {Object.entries(permissionsByFeature).map(([featureKey, permissions]) => {
        if (!permissions.length) return null;

        return (
          <div key={featureKey} className="rounded-2xl border border-gray-200 bg-white">
            <div className="border-b border-gray-100 px-4 py-3">
              <div className="text-sm font-semibold text-gray-900">
                {getFeatureLabel(featureKey)}
              </div>
              <div className="text-xs text-gray-500">
                Permissions are resolved automatically with required dependencies.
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

function RoleEditorModal({
  openRole,
  onClose,
  onSubmit,
  service,
  permissionDefinitions,
  scope,
  vendorId,
}: {
  openRole?: Partial<IRole> | null;
  onClose(): void;
  onSubmit(values: IRoleFormValues): Promise<void>;
  service: UserType.HYRE | UserType.INTERNATIONAL_CARGO_VENDOR;
  permissionDefinitions: IPermissionDefinition[];
  scope: RoleManagementScope;
  vendorId?: string;
}) {
  const isReadOnly = scope === "hyre" || (openRole?._id && openRole?.isMutable === false);
  const title = openRole?._id
    ? isReadOnly
      ? "View Role"
      : "Edit Role"
    : scope === "template"
      ? "Create Role Template"
      : "Create Role";

  return (
    <MyModal width={900} onCancel={onClose} title={title}>
      <Formik
        enableReinitialize
        initialValues={getRoleFormInitialValues(service, scope, vendorId, openRole || undefined)}
        validationSchema={roleValidationSchema}
        onSubmit={onSubmit}
      >
        {({ values, setFieldValue }) => (
          <Form className="flex flex-col gap-5">
            <div className="grid gap-4 md:grid-cols-2">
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
                      New vendor workspaces can use this role as their default template when
                      enabled.
                    </div>
                  </div>
                </label>
              </div>
            ) : null}

            <div className="text-sm font-semibold text-gray-900">Permissions</div>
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
              <MyButton variant="outlined" name="Cancel" onClick={onClose} />
              {!isReadOnly ? (
                <MyButton htmlType="submit" name={openRole?._id ? "Save Changes" : "Create"} />
              ) : null}
            </div>
          </Form>
        )}
      </Formik>
    </MyModal>
  );
}

function CloneTemplateModal({
  open,
  onClose,
  templates,
  onSubmit,
}: {
  open: boolean;
  onClose(): void;
  templates: IRole[];
  onSubmit(values: { templateRole: string; name: string; description: string }): Promise<void>;
}) {
  return (
    <MyModal width={620} onCancel={onClose} title="Clone From Template">
      <Formik
        initialValues={{
          templateRole: templates?.[0]?._id || "",
          name: "",
          description: "",
        }}
        enableReinitialize
        validationSchema={yup.object().shape({
          templateRole: yup.string().required(" "),
          name: yup.string().trim().required(" "),
          description: yup.string().trim(),
        })}
        onSubmit={onSubmit}
      >
        {({ values, setFieldValue }) => {
          const selectedTemplate = templates.find((item) => item._id === values.templateRole);
          const templateOptions: ISelectOption[] = templates.map((template) => ({
            label: template.name,
            value: template._id,
          }));

          return (
            <Form className="flex flex-col gap-4">
              <MyInput
                name="templateRole"
                inputType="select"
                label="Template"
                options={templateOptions}
                isRequired
                onChange={(nextValue) => {
                  const template = templates.find((item) => item._id === nextValue);
                  setFieldValue("templateRole", nextValue);
                  setFieldValue("name", template?.name || "");
                  setFieldValue("description", template?.description || "");
                }}
              />
              {selectedTemplate ? (
                <div className="rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-xs leading-5 text-gray-600">
                  {selectedTemplate.description || "No description added for this template."}
                </div>
              ) : null}
              <MyInput
                name="name"
                label="Role Name"
                placeholder="Role name inside this vendor"
                isRequired
              />
              <MyInput
                name="description"
                label="Description"
                placeholder="Describe how this cloned role will be used"
                inputType="text-area"
              />
              <div className="flex justify-end gap-2 border-t pt-4">
                <MyButton variant="outlined" name="Cancel" onClick={onClose} />
                <MyButton htmlType="submit" name="Clone Role" />
              </div>
            </Form>
          );
        }}
      </Formik>
    </MyModal>
  );
}

export default function RoleManagementPanel({
  service,
  scope,
  vendorId,
  emptyMessage,
}: {
  service: UserType.HYRE | UserType.INTERNATIONAL_CARGO_VENDOR;
  scope: RoleManagementScope;
  vendorId?: string;
  emptyMessage?: string;
}) {
  const {
    isLoading,
    lists,
    getListHandler,
    editHandler,
    deleteHandler,
    publishTemplateHandler,
    unpublishTemplateHandler,
  } = useContext(RoleContext);
  const { getApi } = Api();
  const paginationPrefix = `${scope}-${service}-${vendorId || "global"}`;
  const { page, pageSize, handlePaginationChange, resetPagination } = usePaginationQuery({
    pageKey: `${paginationPrefix}-page`,
    pageSizeKey: `${paginationPrefix}-pageSize`,
    pageSizeOptions: PAGE_SIZE_OPTIONS,
  });
  const { searchValue, setSearchValue, updateSearch } = useSearchQuery({
    paramKey: `${paginationPrefix}-${QueryNames.SEARCH}`,
    onSearchChange: (value) => {
      resetPagination();
      void fetchRoles(1, pageSize, value);
    },
  });
  const [openRole, setOpenRole] = useState<IRole | null>(null);
  const [editorVisible, setEditorVisible] = useState(false);
  const [cloneVisible, setCloneVisible] = useState(false);
  const [templates, setTemplates] = useState<IRole[]>([]);
  const [permissionDefinitions, setPermissionDefinitions] = useState<IPermissionDefinition[]>([]);

  const canCreate = scope !== "hyre";
  const isTemplateScope = scope === "template";
  const isHyreReadOnly = scope === "hyre";

  const fetchRoles = async (nextPage = page, nextPageSize = pageSize, nextSearch = searchValue) => {
    await getListHandler?.({
      havePagination: true,
      page: nextPage,
      pageSize: nextPageSize,
      userType: service,
      vendorID: vendorId,
      isTemplate: isTemplateScope,
      includeUserCount: true,
      search: nextSearch || undefined,
    } as any);
  };

  const fetchTemplateOptions = async () => {
    if (scope !== "vendor" || service !== UserType.INTERNATIONAL_CARGO_VENDOR) return;
    const res = await getApi(ApiUrl.role.get_lists, {
      page: 1,
      pageSize: 100,
      userType: service,
      isTemplate: true,
      includeUserCount: false,
    });
    setTemplates(res?.data?.docs || []);
  };

  const fetchPermissionDefinitions = async () => {
    const res = await getApi(ApiUrl.role.get_permissions, { userType: service });
    setPermissionDefinitions(res?.data || []);
  };

  useEffect(() => {
    void fetchRoles(page, pageSize, searchValue);
  }, [page, pageSize, service, vendorId, scope]);

  useEffect(() => {
    void fetchTemplateOptions();
  }, [scope, service, vendorId]);

  useEffect(() => {
    void fetchPermissionDefinitions();
  }, [service]);

  const rows = lists?.docs || [];
  const safeTemplates = useMemo(
    () => templates.filter((template) => template.isActive !== false),
    [templates]
  );

  const columns: ITableColumns<IRole>[] = [
    {
      title: "Role",
      render: (_, record) => (
        <div className="flex flex-col">
          <div className="font-medium text-gray-900">{record.name}</div>
          <div className="text-xs text-gray-500">
            {record.description || "No description added."}
          </div>
        </div>
      ),
    },
    {
      title: "Permissions",
      render: (_, record) => (
        <div className="flex flex-wrap gap-1">
          <Tag color="blue">{record.privileges?.length || 0} selected</Tag>
          {record.isTemplate ? <Tag color="purple">Template</Tag> : null}
          {record.slug ? <Tag>{record.slug}</Tag> : null}
        </div>
      ),
    },
    {
      title: "Users",
      render: (_, record) => record.userCount ?? 0,
    },
    {
      title: isTemplateScope ? "New Vendors" : "Status",
      render: (_, record) =>
        isTemplateScope ? (
          record.isAssignableToNewVendors ? (
            <Tag color="green">Available</Tag>
          ) : (
            <Tag>Not Available</Tag>
          )
        ) : record.isActive === false ? (
          <Tag color="red">Inactive</Tag>
        ) : (
          <Tag color="green">Active</Tag>
        ),
    },
    {
      title: "More",
      render: (_, record) => {
        const isProtectedRole =
          record.isMutable === false || `${record.slug || ""}`.includes("SUPER_ADMIN");
        const items = [
          {
            label: isHyreReadOnly || record.isMutable === false ? "View" : "Edit",
            onClick: () => {
              setOpenRole(record);
              setEditorVisible(true);
            },
          },
          ...(isTemplateScope
            ? [
                {
                  label: record.isAssignableToNewVendors
                    ? "Unpublish Template"
                    : "Publish Template",
                  onClick: () => {
                    MyConfirm({
                      title: record.isAssignableToNewVendors
                        ? "Unpublish role template?"
                        : "Publish role template to all vendors?",
                      content: record.isAssignableToNewVendors
                        ? "New vendors will no longer receive this template automatically."
                        : "This clones the template into vendor workspaces and marks it available for new vendors.",
                      okText: record.isAssignableToNewVendors ? "Unpublish" : "Publish",
                      cancelText: "Cancel",
                      onOk: async () => {
                        if (record.isAssignableToNewVendors) {
                          await unpublishTemplateHandler?.(record, {
                            onSuccess: async () => {
                              await fetchRoles(page, pageSize, searchValue);
                            },
                          });
                        } else {
                          await publishTemplateHandler?.(record, {
                            onSuccess: async () => {
                              await fetchRoles(page, pageSize, searchValue);
                            },
                          });
                        }
                      },
                    });
                  },
                },
              ]
            : []),
          ...(scope === "vendor"
            ? [
                {
                  label: "Delete",
                  onClick: () => {
                    if (isProtectedRole) return;
                    MyConfirm({
                      title: "Delete role?",
                      content:
                        "Users assigned to this role must be moved first. This only removes the vendor role, not the source template.",
                      okText: "Delete",
                      cancelText: "Cancel",
                      okButtonProps: { danger: true },
                      onOk: async () => {
                        await deleteHandler?.(record._id, {
                          onSuccess: async () => {
                            await fetchRoles(page, pageSize, searchValue);
                          },
                        });
                      },
                    });
                  },
                },
              ]
            : []),
          ...(isTemplateScope
            ? [
                {
                  label: "Delete",
                  onClick: () => {
                    if (isProtectedRole) return;
                    let deleteClones = false;
                    MyConfirm({
                      title: "Delete role template?",
                      content: (
                        <div className="flex flex-col gap-3">
                          <div>
                            Delete only the template, or also remove vendor clones created from it
                            when those roles are not assigned.
                          </div>
                          <Checkbox onChange={(event) => (deleteClones = event.target.checked)}>
                            Also delete cloned vendor roles when safe
                          </Checkbox>
                        </div>
                      ) as any,
                      okText: "Delete",
                      cancelText: "Cancel",
                      okButtonProps: { danger: true },
                      onOk: async () => {
                        await deleteHandler?.(
                          record._id,
                          {
                            onSuccess: async () => {
                              await fetchRoles(page, pageSize, searchValue);
                            },
                          },
                          { deleteTemplateClones: deleteClones }
                        );
                      },
                    });
                  },
                },
              ]
            : []),
        ];

        return <MyMoreOption items={items.filter(Boolean)} />;
      },
    },
  ];

  return (
    <div className="h-full min-h-0 flex flex-col gap-4">
      <div className="flex items-center justify-end gap-3">
        <Input.Search
          className="w-full min-w-[300px] max-w-[400px]"
          value={searchValue}
          allowClear
          placeholder={isTemplateScope ? "Search role template" : "Search role"}
          onChange={(e) => {
            const value = e.target.value;
            setSearchValue(value);
            if (!value) {
              updateSearch("");
            }
          }}
          onSearch={async (value) => {
            updateSearch(value);
          }}
        />

        <div className="flex items-center gap-3">
          {scope === "vendor" ? (
            <MyButton
              variant="outlined"
              name="Clone From Template"
              disabled={!safeTemplates.length}
              onClick={() => setCloneVisible(true)}
            />
          ) : null}
          {canCreate ? (
            <MyButton
              iconType={AppIconType.ADD}
              name={isTemplateScope ? "Create Role Template" : "Create Role"}
              onClick={() => {
                setOpenRole(null);
                setEditorVisible(true);
              }}
            />
          ) : null}
        </div>
      </div>

      <div className="h-full min-h-0 flex flex-col">
        <MyTable
          isLoading={isLoading}
          showSerialNumber
          columns={columns}
          data={rows}
          pagination={{
            currentPage: page,
            totalDocs: lists?.totalDocs,
            pageSize,
            onChange: (nextPage, nextPageSize) => {
              handlePaginationChange(nextPage, nextPageSize);
            },
          }}
        />
      </div>

      {editorVisible ? (
        <RoleEditorModal
          openRole={openRole}
          onClose={() => {
            setEditorVisible(false);
            setOpenRole(null);
          }}
          onSubmit={async (values) => {
            await editHandler?.(values as any, {
              onSuccess: async () => {
                setEditorVisible(false);
                setOpenRole(null);
                await fetchRoles(page, pageSize, searchValue);
              },
            });
          }}
          service={service}
          permissionDefinitions={permissionDefinitions}
          scope={scope}
          vendorId={vendorId}
        />
      ) : null}

      {cloneVisible ? (
        <CloneTemplateModal
          open={cloneVisible}
          onClose={() => setCloneVisible(false)}
          templates={safeTemplates}
          onSubmit={async (values) => {
            const template = safeTemplates.find((item) => item._id === values.templateRole);
            if (!template) return;

            await editHandler?.(
              {
                name: values.name,
                description: values.description || template.description,
                privileges: template.privileges,
                userType: service,
                vendor: vendorId,
                templateRole: template._id,
                isTemplate: false,
              } as any,
              {
                onSuccess: async () => {
                  setCloneVisible(false);
                  await fetchRoles(page, pageSize, searchValue);
                },
              }
            );
          }}
        />
      ) : null}
    </div>
  );
}
