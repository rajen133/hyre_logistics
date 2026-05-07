import React, { useContext, useEffect } from "react";
import { MyButton, MyConfirm, MyMoreOption, MyTable, PageTemplate } from "components";
import { PageLinks } from "constant";
import { AccessPolicyEnum, AppIconType, IBadge, ITableColumns } from "interfaces";
import { BadgeContext } from "../context";
import { useAuthorization, usePaginationQuery, useQueryParams } from "hooks";
import { useNavigate } from "react-router-dom";

function BadgePage() {
  const { isLoading, lists, getListHandler, toggleVisibility, deleteHandler } =
    useContext(BadgeContext);
  const { isActiveList, getResponsiveBackLink } = useQueryParams();
  const navigate = useNavigate();
  const { canAccessRequirement } = useAuthorization();
  const { page, pageSize, handlePaginationChange, resetPagination } = usePaginationQuery();
  const canCreateBadge = canAccessRequirement(AccessPolicyEnum.CREATE_BADGE);
  const canUpdateBadge = canAccessRequirement(AccessPolicyEnum.UPDATE_BADGE);
  const canDeleteBadge = canAccessRequirement(AccessPolicyEnum.DELETE_BADGE);
  const canToggleBadge = canAccessRequirement(AccessPolicyEnum.TOGGLE_BADGE_ACTIVE);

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

  const TableColumns: ITableColumns<IBadge>[] = [
    {
      title: "Name",
      dataIndex: "name",
    },
    {
      title: "More",
      render: (value, record) => {
        const items = [
          canToggleBadge
            ? {
                label: record?.isActive ? "Inactive" : "Active",
                onClick: async () => {
                  await toggleVisibility(record?._id, record?.isActive ? "off" : "on", {
                    onSuccess: async () => {
                      await fetchHandler(page, pageSize);
                    },
                  });
                },
              }
            : null,
          canUpdateBadge
            ? {
                label: "Edit",
                onClick: () => {
                  navigate(PageLinks.badge.edit(record?._id));
                },
              }
            : null,
          canDeleteBadge
            ? {
                label: "Delete",
                onClick: async () => {
                  MyConfirm({
                    title: "Delete badge?",
                    content: "This action cannot be undone.",
                    okText: "Delete",
                    cancelText: "Cancel",
                    okButtonProps: { danger: true },
                    cancelButtonProps: { type: "default" },
                    onOk: async () => {
                      await deleteHandler(record?._id, {
                        onSuccess: async () => {
                          await fetchHandler(page, pageSize);
                        },
                      });
                    },
                  });
                },
              }
            : null,
        ].filter(Boolean) as { label: React.ReactNode; onClick: () => any }[];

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
      title={"Badge"}
      titleRightChildren={
        canCreateBadge ? (
          <MyButton
            name={"Add"}
            size={"middle"}
            variant={"outlined"}
            onClick={() => navigate(PageLinks.badge.create)}
            iconType={AppIconType.ADD}
          />
        ) : null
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

export default BadgePage;
