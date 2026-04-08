import React, { useContext, useEffect } from "react";
import { MyButton, MyMoreOption, MyTable, PageTemplate } from "components";
import { PageLinks } from "constant";
import { AppIconType, IDeliveryType, ITableColumns } from "interfaces";
import { DeliveryTypeContext } from "../context";
import { usePaginationQuery, useQueryParams } from "hooks";
import { useNavigate } from "react-router-dom";
import { getSerialNumber } from "utils";

function DeliveryTypePage() {
  const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];
  const { isLoading, lists, getListHandler, toggleVisibility, deleteHandler } =
    useContext(DeliveryTypeContext);
  const { getResponsiveBackLink, isActiveList } = useQueryParams();
  const navigate = useNavigate();
  const { page, pageSize, handlePaginationChange, resetPagination } = usePaginationQuery({
    pageSizeOptions: PAGE_SIZE_OPTIONS,
  });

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

  const TableColumns: ITableColumns<IDeliveryType>[] = [
    {
      title: "S.N.",
      render: (value, record, index) => {
        return `${getSerialNumber(index, page, pageSize)}.`;
      },
    },
    {
      title: "Name",
      dataIndex: "name",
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
                  navigate(PageLinks.deliveryType.edit(record?._id));
                },
              },
              {
                label: "Delete",
                onClick: async () => {
                  await deleteHandler(record?._id, {
                    onSuccess: async () => {
                      await fetchHandler(page, pageSize);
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
      title={"Delivery Type"}
      titleRightChildren={
        <>
          <MyButton
            size={"middle"}
            variant={"outlined"}
            name={"Create"}
            onClick={() => navigate(PageLinks.deliveryType.create)}
            iconType={AppIconType.ADD}
          />
        </>
      }
    >
      <div className="h-full min-h-0 flex flex-col">
        <MyTable
          isLoading={isLoading}
          columns={TableColumns}
          data={lists?.docs}
          pagination={{
            currentPage: page,
            totalDocs: lists?.totalDocs,
            pageSize,
            pageSizeOptions: PAGE_SIZE_OPTIONS,
            showSizeChanger: true,
            onChange: (page, nextPageSize) => {
              handlePaginationChange(page, nextPageSize);
            },
          }}
        />
      </div>
    </PageTemplate>
  );
}

export default DeliveryTypePage;
