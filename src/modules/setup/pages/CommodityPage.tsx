import React, { useContext, useEffect } from "react";
import { MyButton, MyConfirm, MyMoreOption, MyTable, PageTemplate } from "components";
import { PageLinks } from "constant";
import { AccessPolicyEnum, AppIconType, ICommodity, ITableColumns } from "interfaces";
import { CommodityContext } from "../context";
import { useAuthorization, usePaginationQuery, useQueryParams } from "hooks";
import { useNavigate } from "react-router-dom";

const truncateText = (value: string | undefined, maxLength: number) => {
  if (!value) return "N/A";
  return value.length > maxLength ? `${value.slice(0, maxLength)}...` : value;
};

function CommodityPage() {
  const { isLoading, lists, getListHandler, toggleVisibility, deleteHandler } =
    useContext(CommodityContext);
  const { isActiveList, getResponsiveBackLink } = useQueryParams();
  const navigate = useNavigate();
  const { canAccessRequirement } = useAuthorization();
  const { page, pageSize, handlePaginationChange, resetPagination } = usePaginationQuery();
  const canCreateCommodity = canAccessRequirement(AccessPolicyEnum.CREATE_COMMODITY);
  const canUpdateCommodity = canAccessRequirement(AccessPolicyEnum.UPDATE_COMMODITY);
  const canDeleteCommodity = canAccessRequirement(AccessPolicyEnum.DELETE_COMMODITY);
  const canToggleCommodity = canAccessRequirement(AccessPolicyEnum.TOGGLE_COMMODITY_ACTIVE);

  useEffect(() => {
    resetPagination();
  }, [isActiveList]);

  const fetchHandler = async (page = 1, nextPageSize = pageSize) => {
    await getListHandler({
      toggleStatus: isActiveList ? "on" : "off",
      page,
      pageSize: nextPageSize,
      havePagination: true,
    });
  };
  useEffect(() => {
    (async () => {
      await fetchHandler(page, pageSize);
    })();
  }, [isActiveList, page, pageSize]);

  const TableColumns: ITableColumns<ICommodity>[] = [
    {
      title: "Name",
      render: (value, record) => {
        return <div className="max-w-[220px] break-words">{truncateText(record?.name, 50)}</div>;
      },
    },
    {
      title: "Description",
      render: (value, record) => {
        return (
          <div
            className="max-w-[320px] whitespace-normal break-words"
            style={{
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {truncateText(record?.description, 200)}
          </div>
        );
      },
    },
    {
      title: "Fragile",
      render: (value, record) => {
        return record?.isFragile ? "Fragile" : "Non-fragile";
      },
    },
    {
      title: "More",
      render: (value, record) => {
        const items = [
          canToggleCommodity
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
          canUpdateCommodity
            ? {
                label: "Edit",
                onClick: () => {
                  navigate(PageLinks.commodity.edit(record?._id));
                },
              }
            : null,
          canDeleteCommodity
            ? {
                label: "Delete",
                onClick: async () => {
                  MyConfirm({
                    title: "Delete commodity?",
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
      title={"Commodity"}
      titleRightChildren={
        canCreateCommodity ? (
          <MyButton
            name={"Add"}
            size={"middle"}
            variant={"outlined"}
            onClick={() => navigate(PageLinks.commodity.create)}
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
            onChange: (page, nextPageSize) => {
              handlePaginationChange(page, nextPageSize);
            },
          }}
        />
      </div>
    </PageTemplate>
  );
}

export default CommodityPage;
