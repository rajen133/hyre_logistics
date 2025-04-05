import React, { useContext, useEffect } from "react";
import { MyTable, PageTemplate, UserProfileCard } from "components";
import { IAdminUser, ITableColumns, IUser } from "interfaces";
import { CustomerContext, UserContext } from "../context";
import { useQueryParams } from "hooks";
import { Badge, Tag } from "antd";

function CustomerPage() {
  const { isLoading, lists, getListHandler } = useContext(CustomerContext);
  const { isActiveList } = useQueryParams();

  const fetchHandler = async () => {
    await getListHandler({
      toggleStatus: isActiveList ? "on" : "off",
    });
  };
  useEffect(() => {
    (async () => {
      await fetchHandler();
    })();
  }, [isActiveList]);
  const { getResponsiveBackLink } = useQueryParams();

  const TableColumns: ITableColumns<IUser>[] = [
    {
      title: "S.N.",
      render: (value, record, index) => {
        return `${index + 1}.`;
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
      <div>
        <MyTable
          isLoading={isLoading}
          columns={TableColumns}
          data={lists?.docs}
        />
      </div>
    </PageTemplate>
  );
}

export default CustomerPage;
