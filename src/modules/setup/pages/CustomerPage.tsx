import React, { useContext, useEffect } from "react";
import { MyTable, PageTemplate, UserProfileCard } from "components";
import { IAdminUser, ITableColumns, IUser } from "interfaces";
import { CustomerContext, UserContext } from "../context";
import { useQueryParams } from "hooks";
import { Badge, Tag } from "antd";
import { getSerialNumber } from "utils";

function CustomerPage() {
  const { isLoading, lists, getListHandler, currentPage } =
    useContext(CustomerContext);
  const { isActiveList } = useQueryParams();

  const fetchHandler = async (page?: number) => {
    await getListHandler({
      toggleStatus: isActiveList ? "on" : "off",
      page: page,
    });
  };
  useEffect(() => {
    (async () => {
      await fetchHandler(1);
    })();
  }, [isActiveList]);
  const { getResponsiveBackLink } = useQueryParams();

  const TableColumns: ITableColumns<IUser>[] = [
    {
      title: "S.N.",
      render: (value, record, index) => {
        return getSerialNumber(index, currentPage);
      },
    },
    {
      title: "Name",
      render: (value, record) => {
        return (
          <UserProfileCard
            profile={record?.displayPicture}
            name={record?.name}
          />
        );
      },
    },
    {
      title: "Status",
      render: (value, record) => {
        return (
          <Tag color={record?.isEmailVerified ? "green" : "red"}>
            {record?.isEmailVerified ? "Verified" : "Unverified"}
          </Tag>
        );
      },
    },
    {
      title: "Email",
      render: (value, record) => {
        return record?.email;
      },
    },
  ];
  return (
    <PageTemplate backLink={getResponsiveBackLink()} title={"Customers"}>
      <MyTable
        isLoading={isLoading}
        columns={TableColumns}
        data={lists?.docs}
        pagination={{
          currentPage: currentPage,
          onChange: async (page) => {
            await fetchHandler(page);
          },
          totalDocs: lists?.totalDocs,
        }}
      />
    </PageTemplate>
  );
}

export default CustomerPage;
