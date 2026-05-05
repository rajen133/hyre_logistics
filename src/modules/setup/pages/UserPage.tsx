import React, { useContext, useEffect, useState } from "react";
import {
  MyButton,
  MyTable,
  PageTemplate,
  UserProfileCard,
  MyMoreOption,
  MyConfirm,
} from "components";
import {
  AccessPolicyEnum,
  IAdminUser,
  ITableColumns,
  AppIconType,
  QueryNames,
  UserType,
} from "interfaces";
import { UserContext } from "../context";
import { useAuthorization, usePaginationQuery, useQueryParams } from "hooks";

import { ApiUrl, PageLinks } from "constant";
import { useNavigate } from "react-router-dom";
import { Input } from "antd";
import { Api } from "services";
function UserPage() {
  // eslint-disable-next-line @typescript-eslint/unbound-method
  const { isLoading, lists, getListHandler } = useContext(UserContext);
  const { isActiveList, getResponsiveBackLink } = useQueryParams();
  const navigate = useNavigate();
  const { putApi } = Api();
  const { currentRole, isVendor, canAccessRequirement } = useAuthorization();
  const { page, pageSize, handlePaginationChange, resetPagination } = usePaginationQuery();
  const [search, setSearch] = useState("");
  const canReadUsers = canAccessRequirement(AccessPolicyEnum.USER_MANAGEMENT);
  const canCreateUser = canAccessRequirement(AccessPolicyEnum.CREATE_USER);
  const canManageUsers = canAccessRequirement(AccessPolicyEnum.MANAGE_USERS);
  const canToggleUserActive = canAccessRequirement(AccessPolicyEnum.TOGGLE_USER_ACTIVE);

  useEffect(() => {
    resetPagination();
  }, [isActiveList]);

  const fetchHandler = async (nextPage = page, nextPageSize = pageSize) => {
    if (!canReadUsers) return;

    await getListHandler({
      toggleStatus: isActiveList ? "on" : "off",
      page: nextPage,
      pageSize: nextPageSize,
      havePagination: true,
      userType: currentRole || UserType.HYRE,
      search: search || undefined,
    });
  };
  useEffect(() => {
    void fetchHandler(page, pageSize);
  }, [canReadUsers, currentRole, isActiveList, page, pageSize]);

  const tableData = (lists?.docs || []).filter((record: IAdminUser) =>
    isActiveList ? record?.isActive !== false : record?.isActive === false
  );

  const TableColumns: ITableColumns<IAdminUser>[] = [
    {
      title: "Name",
      render: (value, record) => {
        return <UserProfileCard name={record?.customer?.name} />;
      },
    },
    {
      title: "Email",
      render: (value, record) => {
        return record?.customer?.email;
      },
    },
    {
      title: "Role",
      render: (_, record) => record?.role?.name || "-",
    },
    {
      title: "More",
      render: (_, record) => {
        if (isVendor && record?.isPrimaryUser) {
          return <span className="text-sm text-gray-400">Protected</span>;
        }

        const items = [
          ...(canManageUsers
            ? [
                {
                  label: "Edit",
                  onClick: () =>
                    navigate(
                      `${PageLinks.setup.edit(record?.customer?._id)}?${
                        QueryNames.WORKSPACE_ID
                      }=${record?._id}`,
                      {
                        state: { user: record },
                      }
                    ),
                },
              ]
            : []),
          ...(canToggleUserActive
            ? [
                {
                  label: record?.isActive === false ? "Activate" : "Deactivate",
                  onClick: () => {
                    MyConfirm({
                      title: record?.isActive === false ? "Activate user?" : "Deactivate user?",
                      content:
                        record?.isActive === false
                          ? isVendor
                            ? "This user will regain vendor workspace access."
                            : "This user will regain Hyre admin access."
                          : isVendor
                            ? "This user will no longer be able to access the vendor workspace."
                            : "This user will no longer be able to access the Hyre admin workspace.",
                      okText: record?.isActive === false ? "Activate" : "Deactivate",
                      cancelText: "Cancel",
                      onOk: async () => {
                        const nextStatus = record?.isActive === false ? "on" : "off";
                        const customerId = String(record?.customer?._id ?? "");
                        const workspaceId = String(record?._id ?? "");
                        const url =
                          `${ApiUrl.user.put_toggleVisibility(customerId, nextStatus)}` +
                          `?workspaceID=${workspaceId}`;
                        await putApi(url);
                        await fetchHandler(page, pageSize);
                      },
                    });
                  },
                },
              ]
            : []),
        ];

        if (!items.length) {
          return <span className="text-sm text-gray-400">No access</span>;
        }

        return <MyMoreOption items={items} />;
      },
    },
  ];

  return (
    <PageTemplate
      haveActiveInactiveSwitch
      backLink={getResponsiveBackLink()}
      title={isVendor ? "User Management" : "Users"}
      titleRightChildren={
        <div className="flex items-center gap-3">
          <Input.Search
            allowClear
            value={search}
            placeholder="Search user"
            onChange={(event) => setSearch(event.target.value)}
            onSearch={() => {
              resetPagination();
              void fetchHandler(1, pageSize);
            }}
          />
          {canCreateUser ? (
            <MyButton
              variant={"outlined"}
              name={"Add"}
              size={"middle"}
              onClick={() => navigate(PageLinks.setup.create)}
              iconType={AppIconType.ADD}
            />
          ) : null}
        </div>
      }
    >
      <div className="h-full min-h-0 flex flex-col">
        <MyTable
          isLoading={isLoading}
          showSerialNumber
          columns={TableColumns}
          data={tableData}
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
    </PageTemplate>
  );
}

export default UserPage;
