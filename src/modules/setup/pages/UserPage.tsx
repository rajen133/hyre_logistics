import React, { useContext, useEffect, useState } from "react";
import {
  MyButton,
  MyTable,
  PageTemplate,
  UserProfileCard,
  MyMoreOption,
  MyConfirm,
} from "components";
import { IAdminUser, ITableColumns, AppIconType } from "interfaces";
import { UserContext } from "../context";
import { usePaginationQuery, useQueryParams } from "hooks";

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
  const { page, pageSize, handlePaginationChange, resetPagination } = usePaginationQuery();
  const [search, setSearch] = useState("");

  useEffect(() => {
    resetPagination();
  }, [isActiveList]);

  const fetchHandler = async (nextPage = page, nextPageSize = pageSize) => {
    await getListHandler({
      toggleStatus: isActiveList ? "on" : "off",
      page: nextPage,
      pageSize: nextPageSize,
      havePagination: true,
      userType: "hyre",
      search: search || undefined,
    });
  };
  useEffect(() => {
    void fetchHandler(page, pageSize);
  }, [isActiveList, page, pageSize]);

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
      render: (_, record) => (
        <MyMoreOption
          items={[
            {
              label: "Edit",
              onClick: () =>
                navigate(PageLinks.setup.edit(record?.customer?._id), {
                  state: { user: record },
                }),
            },
            {
              label: record?.isActive === false ? "Activate" : "Deactivate",
              onClick: () => {
                MyConfirm({
                  title: record?.isActive === false ? "Activate user?" : "Deactivate user?",
                  content:
                    record?.isActive === false
                      ? "This user will regain Hyre admin access."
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
          ]}
        />
      ),
    },
  ];

  return (
    <PageTemplate
      haveActiveInactiveSwitch
      backLink={getResponsiveBackLink()}
      title={"Users"}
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
          <MyButton
            variant={"outlined"}
            name={"Add"}
            size={"middle"}
            onClick={() => navigate(PageLinks.setup.create)}
            iconType={AppIconType.ADD}
          />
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
