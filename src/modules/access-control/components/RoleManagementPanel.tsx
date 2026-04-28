import React, { useCallback, useContext, useEffect, useRef } from "react";
import { Checkbox, Input, Tag } from "antd";
import { AppIconType, IRole, ITableColumns, QueryNames, UserType } from "interfaces";
import { MyConfirm, MyMoreOption, MyTable, MyButton } from "components";
import { PAGE_SIZE_OPTIONS, PageLinks } from "constant";
import { RoleContext } from "modules/setup/context";
import { useAuthorization, usePaginationQuery, useSearchQuery } from "hooks";
import { useLocation, useNavigate } from "react-router-dom";
import { RoleManagementScope } from "./RoleEditorForm";
import { AccessPolicyEnum } from "interfaces";

const HYRE_SUPER_ADMIN_SLUG = "HYRE_SUPER_ADMIN";

const isEditableProtectedRole = (role?: Partial<IRole> | null) =>
  role?.slug === HYRE_SUPER_ADMIN_SLUG && role?.userType === UserType.HYRE;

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
  const roleContext = useContext(RoleContext);
  const { isLoading, lists } = roleContext;
  const getListHandlerRef = useRef((query?: Parameters<typeof roleContext.getListHandler>[0]) =>
    roleContext.getListHandler(query)
  );
  const deleteHandlerRef = useRef((...args: Parameters<typeof roleContext.deleteHandler>) =>
    roleContext.deleteHandler(...args)
  );
  const publishTemplateHandlerRef = useRef(
    (...args: Parameters<typeof roleContext.publishTemplateHandler>) =>
      roleContext.publishTemplateHandler(...args)
  );
  const unpublishTemplateHandlerRef = useRef(
    (...args: Parameters<typeof roleContext.unpublishTemplateHandler>) =>
      roleContext.unpublishTemplateHandler(...args)
  );
  const syncTemplateHandlerRef = useRef(
    (...args: Parameters<typeof roleContext.syncTemplateHandler>) =>
      roleContext.syncTemplateHandler(...args)
  );
  getListHandlerRef.current = (query?: Parameters<typeof roleContext.getListHandler>[0]) =>
    roleContext.getListHandler(query);
  deleteHandlerRef.current = (...args: Parameters<typeof roleContext.deleteHandler>) =>
    roleContext.deleteHandler(...args);
  publishTemplateHandlerRef.current = (
    ...args: Parameters<typeof roleContext.publishTemplateHandler>
  ) => roleContext.publishTemplateHandler(...args);
  syncTemplateHandlerRef.current = (...args: Parameters<typeof roleContext.syncTemplateHandler>) =>
    roleContext.syncTemplateHandler(...args);
  unpublishTemplateHandlerRef.current = (
    ...args: Parameters<typeof roleContext.unpublishTemplateHandler>
  ) => roleContext.unpublishTemplateHandler(...args);
  const { canAccessRequirement, isAdmin } = useAuthorization();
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

  const isTemplateScope = scope === "template";
  const isVendorScope = scope === "vendor";
  const canCreateRole = canAccessRequirement(AccessPolicyEnum.CREATE_ROLE);
  const canUpdateRole = canAccessRequirement(AccessPolicyEnum.UPDATE_ROLE);
  const canReadRoleDetail = canAccessRequirement(AccessPolicyEnum.READ_ROLE_DETAIL);
  const canDeleteRole = canAccessRequirement(AccessPolicyEnum.DELETE_ROLE);
  const canPublishRoleTemplate = canAccessRequirement(AccessPolicyEnum.PUBLISH_ROLE_TEMPLATE);
  const canSyncRoleTemplate = canAccessRequirement(AccessPolicyEnum.SYNC_ROLE_TEMPLATE);
  const canReadRoles = canAccessRequirement(AccessPolicyEnum.READ_ROLES);
  type RoleListQuery = Parameters<typeof roleContext.getListHandler>[0];

  const fetchRoles = useCallback(
    async (nextPage: number, nextPageSize: number, nextSearch: string) => {
      if (!canReadRoles) return;
      const query: RoleListQuery = {
        havePagination: true,
        page: nextPage,
        pageSize: nextPageSize,
        userType: service,
        vendorID: vendorId,
        isTemplate: isTemplateScope,
        includeUserCount: true,
        search: nextSearch || undefined,
      };
      await getListHandlerRef.current(query);
    },
    [canReadRoles, isTemplateScope, isVendorScope, service, vendorId]
  );

  useEffect(() => {
    void fetchRoles(page, pageSize, searchValue);
  }, [fetchRoles, page, pageSize, searchValue]);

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
          {!isVendorScope && record.isTemplate ? <Tag color="purple">Template</Tag> : null}
          {!isVendorScope && record.slug ? <Tag>{record.slug}</Tag> : null}
        </div>
      ),
    },
    {
      title: "Users",
      render: (_: unknown, record: IRole) => record.userCount ?? 0,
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
              ) : record.isVisibleForAssignment === false ? (
                <Tag color="orange">Unpublished</Tag>
              ) : (
                <Tag color="green">Active</Tag>
              ),
          },
        ]),
    {
      title: "More",
      render: (_, record) => {
        const isProtectedRole = `${record.slug || ""}`.includes("SUPER_ADMIN");
        const isReadOnlyRole = record.isMutable === false && !isEditableProtectedRole(record);
        const canViewRole = canReadRoleDetail;
        const canEditRole = canUpdateRole && (isAdmin || !isReadOnlyRole);
        const canDeleteThisRole = record.isMutable !== false && !isProtectedRole;
        const canToggleThisRole =
          !isTemplateScope && record.isMutable !== false && !isProtectedRole;
        const items = [
          ...(canViewRole
            ? [
                {
                  label: "View",
                  onClick: () =>
                    navigate(
                      PageLinks.setup.roleDetail(record._id, {
                        service,
                        scope,
                        vendorID: vendorId,
                        returnUrl: currentUrl,
                      })
                    ),
                },
              ]
            : []),
          ...(canEditRole
            ? [
                {
                  label: "Edit",
                  onClick: () =>
                    navigate(
                      PageLinks.setup.roleEdit(record._id, {
                        service,
                        scope,
                        vendorID: vendorId,
                        returnUrl: currentUrl,
                      })
                    ),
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
                            await unpublishTemplateHandlerRef.current?.(record, {
                              onSuccess: async () => {
                                await fetchRoles(page, pageSize, searchValue);
                              },
                            });
                          } else {
                            await publishTemplateHandlerRef.current?.(record, {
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
          ...(isTemplateScope
            ? canSyncRoleTemplate
              ? [
                  {
                    label: "Sync to Vendors",
                    onClick: () => {
                      MyConfirm({
                        title: "Sync role template to vendor workspaces?",
                        content:
                          "This updates existing published vendor clones in place and restores assignment visibility for previously unpublished published clones.",
                        okText: "Sync",
                        cancelText: "Cancel",
                        onOk: async () => {
                          await syncTemplateHandlerRef.current?.(record, {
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
          ...(!isTemplateScope && canDeleteRole && canToggleThisRole
            ? [
                {
                  label: record.isActive === false ? "Activate" : "Deactivate",
                  onClick: () => {
                    MyConfirm({
                      title: record.isActive === false ? "Activate role?" : "Deactivate role?",
                      content:
                        record.isActive === false
                          ? "Users with this role will be able to log in again unless their user account is inactive."
                          : "All users currently assigned to this role will be logged out immediately and blocked from logging in until the role is activated again.",
                      okText: record.isActive === false ? "Activate" : "Deactivate",
                      cancelText: "Cancel",
                      okButtonProps: record.isActive === false ? undefined : { danger: true },
                      onOk: async () => {
                        await roleContext.toggleVisibility(
                          record._id,
                          record.isActive === false ? "on" : "off",
                          {
                            onSuccess: async () => {
                              await fetchRoles(page, pageSize, searchValue);
                            },
                          }
                        );
                      },
                    });
                  },
                },
              ]
            : []),
          ...(!isTemplateScope
            ? canDeleteRole && canDeleteThisRole
              ? [
                  {
                    label: "Delete",
                    onClick: () => {
                      if (!canDeleteThisRole) return;
                      MyConfirm({
                        title: "Delete role?",
                        content:
                          scope === "vendor"
                            ? "Users assigned to this role must be moved first. This only removes the vendor role, not the source template."
                            : "Users assigned to this role must be moved first before it can be deleted.",
                        okText: "Delete",
                        cancelText: "Cancel",
                        okButtonProps: { danger: true },
                        onOk: async () => {
                          await deleteHandlerRef.current?.(record._id, {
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
            ? canDeleteRole && canDeleteThisRole
              ? [
                  {
                    label: "Delete",
                    onClick: () => {
                      if (!canDeleteThisRole) return;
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
                        ),
                        okText: "Delete",
                        cancelText: "Cancel",
                        okButtonProps: { danger: true },
                        onOk: async () => {
                          await deleteHandlerRef.current?.(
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
          onSearch={(value) => {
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
    </div>
  );
}
