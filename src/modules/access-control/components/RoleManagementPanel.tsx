import React, { useContext, useEffect, useState } from "react";
import { Checkbox, Input, Tag } from "antd";
import {
  AppIconType,
  IPermissionDefinition,
  IRole,
  ITableColumns,
  QueryNames,
  UserType,
} from "interfaces";
import { MyConfirm, MyModal, MyMoreOption, MyTable, MyButton } from "components";
import { ApiUrl, PAGE_SIZE_OPTIONS, PageLinks } from "constant";
import { Api } from "services";
import { RoleContext } from "modules/setup/context";
import { useAuthorization, usePaginationQuery, useSearchQuery } from "hooks";
import { useLocation, useNavigate } from "react-router-dom";
import RoleEditorForm, { RoleManagementScope, getRoleFormInitialValues } from "./RoleEditorForm";
import { AccessPolicyEnum } from "interfaces";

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
  onSubmit(values: any): Promise<void>;
  service: UserType.HYRE | UserType.INTERNATIONAL_CARGO_VENDOR;
  permissionDefinitions: IPermissionDefinition[];
  scope: RoleManagementScope;
  vendorId?: string;
}) {
  const isReadOnly = openRole?._id && openRole?.isMutable === false;
  const title = openRole?._id ? (isReadOnly ? "View Role" : "Edit Role") : "Create Role";

  return (
    <MyModal width={900} onCancel={onClose} title={title}>
      <RoleEditorForm
        initialValues={getRoleFormInitialValues(service, scope, vendorId, openRole || undefined)}
        onCancel={onClose}
        onSubmit={onSubmit}
        service={service}
        permissionDefinitions={permissionDefinitions}
        scope={scope}
        isReadOnly={Boolean(isReadOnly)}
      />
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
  const { canAccessRequirement } = useAuthorization();
  const { getApi } = Api();
  const navigate = useNavigate();
  const location = useLocation();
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
  const [permissionDefinitions, setPermissionDefinitions] = useState<IPermissionDefinition[]>([]);

  const isTemplateScope = scope === "template";
  const canCreateRole = canAccessRequirement(AccessPolicyEnum.CREATE_ROLE);
  const canUpdateRole = canAccessRequirement(AccessPolicyEnum.UPDATE_ROLE);
  const canReadRoleDetail = canAccessRequirement(AccessPolicyEnum.READ_ROLE_DETAIL);
  const canDeleteRole = canAccessRequirement(AccessPolicyEnum.DELETE_ROLE);
  const canPublishRoleTemplate = canAccessRequirement(AccessPolicyEnum.PUBLISH_ROLE_TEMPLATE);
  const canReadRoles = canAccessRequirement(AccessPolicyEnum.READ_ROLES);

  const fetchRoles = async (nextPage = page, nextPageSize = pageSize, nextSearch = searchValue) => {
    if (!canReadRoles) return;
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

  const fetchPermissionDefinitions = async () => {
    if (!canReadRoles) return;
    const res = await getApi(ApiUrl.role.get_permissions, { userType: service });
    setPermissionDefinitions(res?.data || []);
  };

  useEffect(() => {
    void fetchRoles(page, pageSize, searchValue);
  }, [canReadRoles, page, pageSize, service, vendorId, scope]);

  useEffect(() => {
    void fetchPermissionDefinitions();
  }, [canReadRoles, service]);

  const rows = lists?.docs || [];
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
    ...(isTemplateScope
      ? ([
          {
            title: "New Vendors",
            render: (_: unknown, record: IRole) =>
              record.isAssignableToNewVendors ? (
                <Tag color="green">Available</Tag>
              ) : (
                <Tag>Unavailable</Tag>
              ),
          },
          {
            title: "Existing Vendors",
            render: (_: unknown, record: IRole) =>
              record.isPublishedToVendors ? (
                <Tag color="green">Published</Tag>
              ) : (
                <Tag>Unpublished</Tag>
              ),
          },
        ] as ITableColumns<IRole>[])
      : [
          {
            title: "Status",
            render: (_: unknown, record: IRole) =>
              record.isActive === false ? (
                <Tag color="red">Inactive</Tag>
              ) : (
                <Tag color="green">Active</Tag>
              ),
          },
        ]),
    {
      title: "More",
      render: (_, record) => {
        const isProtectedRole =
          record.isMutable === false || `${record.slug || ""}`.includes("SUPER_ADMIN");
        const canOpenRole =
          record.isMutable === false ? canReadRoleDetail : canUpdateRole || canReadRoleDetail;
        const roleActionLabel = record.isMutable === false || !canUpdateRole ? "View" : "Edit";
        const items = [
          ...(canOpenRole
            ? [
                {
                  label: roleActionLabel,
                  onClick: () => {
                    setOpenRole(record);
                    setEditorVisible(true);
                  },
                },
              ]
            : []),
          ...(isTemplateScope
            ? canPublishRoleTemplate
              ? [
                  {
                    label: record.isPublishedToVendors
                      ? "Unpublish from Vendors"
                      : "Publish to Existing Vendors",
                    onClick: () => {
                      MyConfirm({
                        title: record.isPublishedToVendors
                          ? "Unpublish role template from existing vendors?"
                          : "Publish role template to existing vendors?",
                        content: record.isPublishedToVendors
                          ? "This removes only the clones created by the publish action, as long as no vendor users are still assigned to them."
                          : "This clones the template into all current vendor workspaces. Availability for new vendors remains a separate setting.",
                        okText: record.isPublishedToVendors ? "Unpublish" : "Publish",
                        cancelText: "Cancel",
                        onOk: async () => {
                          if (record.isPublishedToVendors) {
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
              : []
            : []),
          ...(scope === "vendor"
            ? canDeleteRole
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
              : []
            : []),
          ...(isTemplateScope
            ? canDeleteRole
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
              : []
            : []),
        ];

        if (!items.length) {
          return <span className="text-sm text-gray-400">No access</span>;
        }

        return <MyMoreOption items={items.filter(Boolean)} />;
      },
    },
  ];

  const currentUrl = `${location.pathname}${location.search}`;
  const createButtonLabel =
    scope === "template"
      ? "Create Role Template"
      : scope === "vendor"
        ? "Create / Import Role"
        : "Create Role";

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

        {canCreateRole ? (
          <MyButton
            iconType={AppIconType.ADD}
            name={createButtonLabel}
            onClick={() =>
              navigate(
                PageLinks.setup.roleCreate({
                  service,
                  scope,
                  vendorID: vendorId,
                  returnUrl: currentUrl,
                })
              )
            }
          />
        ) : null}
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

      {!rows.length && !isLoading && emptyMessage ? (
        <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-500">
          {emptyMessage}
        </div>
      ) : null}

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
    </div>
  );
}
