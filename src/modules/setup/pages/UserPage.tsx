import React, { useContext, useEffect } from "react";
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

import { PageLinks } from "constant";
import { useNavigate } from "react-router-dom";
function UserPage() {
  const { isLoading, lists, getListHandler, deleteHandler } = useContext(UserContext);
  const { isActiveList, getResponsiveBackLink } = useQueryParams();
  const navigate = useNavigate();
  const { page, pageSize, handlePaginationChange, resetPagination } = usePaginationQuery();

  useEffect(() => {
    resetPagination();
  }, [isActiveList]);

  const fetchHandler = async (nextPage = page, nextPageSize = pageSize) => {
    await getListHandler({
      toggleStatus: isActiveList ? "on" : "off",
      page: nextPage,
      pageSize: nextPageSize,
      havePagination: true,
    });
  };
  useEffect(() => {
    void fetchHandler(page, pageSize);
  }, [isActiveList, page, pageSize]);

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
      title: "More",
      render: (_, record) => (
        <MyMoreOption
          items={[
            {
              label: "Edit",
              onClick: () => navigate(PageLinks.setup.edit(record?.customer?._id)),
            },
            {
              label: "Delete",
              onClick: () => {
                MyConfirm({
                  title: "Delete user?",
                  content: "This action cannot be undone.",
                  okText: "Delete",
                  cancelText: "Cancel",
                  okButtonProps: { danger: true },
                  cancelButtonProps: { type: "default" },
                  onOk: async () => {
                    await deleteHandler(record?.customer?._id, {
                      onSuccess: async () => {
                        await fetchHandler(page, pageSize);
                      },
                    });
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
        <>
          <MyButton
            variant={"outlined"}
            name={"Add"}
            size={"middle"}
            onClick={() => navigate(PageLinks.setup.create)}
            iconType={AppIconType.ADD}
          />
        </>
      }
    >
      <div className="h-full min-h-0 flex flex-col">
        <MyTable
          isLoading={isLoading}
          showSerialNumber
          columns={TableColumns}
          data={lists?.docs}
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
