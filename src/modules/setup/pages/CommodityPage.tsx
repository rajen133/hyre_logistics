import React, { useContext, useEffect } from "react";
import { MyButton, MyConfirm, MyMoreOption, MyTable, PageTemplate } from "components";
import { PageLinks } from "constant";
import { AppIconType, ICommodity, ITableColumns } from "interfaces";
import { CommodityContext } from "../context";
import { usePaginationQuery, useQueryParams } from "hooks";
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
  const { page, pageSize, handlePaginationChange, resetPagination } = usePaginationQuery();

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
        return (
          <MyMoreOption
            items={[
              {
                label: record?.isActive ? "Inactive" : "Active",
                onClick: async () => {
                  await toggleVisibility(record?._id, record?.isActive ? "off" : "on", {
                    onSuccess: async () => {
                      await fetchHandler(page, pageSize);
                    },
                  });
                },
              },
              {
                label: "Edit",
                onClick: () => {
                  navigate(PageLinks.commodity.edit(record?._id));
                },
              },
              {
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
              },
            ]}
          />
        );
      },
    },
  ];

  return (
    <PageTemplate
      haveActiveInactiveSwitch
      backLink={getResponsiveBackLink()}
      title={"Commodity"}
      titleRightChildren={
        <>
          <MyButton
            name={"Add"}
            size={"middle"}
            variant={"outlined"}
            onClick={() => navigate(PageLinks.commodity.create)}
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
