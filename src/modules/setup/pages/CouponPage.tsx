import React, { useContext, useEffect } from "react";
import { MyButton, MyMoreOption, MyTable, PageTemplate } from "components";
import { PageLinks } from "constant";
import { AppIconType, CouponDiscountTypeEnum, ICoupon, ITableColumns } from "interfaces";
import { CouponContext } from "../context";
import { usePaginationQuery, useQueryParams } from "hooks";
import { useNavigate } from "react-router-dom";
import moment from "moment";
import { getSerialNumber } from "utils";

function CouponPage() {
  const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];
  const { isLoading, lists, getListHandler, toggleVisibility, deleteHandler } =
    useContext(CouponContext);
  const { getResponsiveBackLink, isActiveList } = useQueryParams();
  const navigate = useNavigate();
  const { page, pageSize, setPagination, resetPagination } = usePaginationQuery({
    pageSizeOptions: PAGE_SIZE_OPTIONS,
  });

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
    (async () => {
      await fetchHandler(page, pageSize);
    })();
  }, [isActiveList, page, pageSize]);

  const TableColumns: ITableColumns<ICoupon>[] = [
    {
      title: "S.N.",
      render: (value, record, index) => {
        return `${getSerialNumber(index, page)}.`;
      },
    },
    {
      title: "Code",
      render: (value, record, index) => {
        return <span className={"uppercase whitespace-nowrap"}>{record?.code}</span>;
      },
    },
    {
      title: "Valid From",
      render: (value, record, index) => {
        return (
          <span className={"whitespace-nowrap"}>
            {moment(record?.validFrom).format("YYYY-MM-DD hh:mm A")}
          </span>
        );
      },
    },
    {
      title: "Valid Until",
      render: (value, record, index) => {
        return (
          <span className={"whitespace-nowrap"}>
            {moment(record?.validUntil).format("YYYY-MM-DD hh:mm A")}
          </span>
        );
      },
    },
    {
      title: "Total Quantity",
      render: (value, record, index) => {
        return record?.totalQuantity;
      },
    },
    {
      title: "Available Quantity",
      render: (value, record, index) => {
        return record?.availableQuantity;
      },
    },
    {
      title: "Discount",
      render: (value, record, index) => {
        const discount = record?.discount;
        const type = record?.discountType;
        return (
          <span className={"whitespace-nowrap"}>
            {type === CouponDiscountTypeEnum.PERCENTAGE ? `${discount}%` : `Rs. ${discount}`}
          </span>
        );
      },
    },
    {
      title: "Per customer usage",
      render: (value, record, index) => {
        return record?.perCustomerUsage;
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
                  navigate(PageLinks.coupon.edit(record?._id));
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
      title={"Coupon"}
      titleRightChildren={
        <>
          <MyButton
            size={"middle"}
            variant={"outlined"}
            onClick={() => navigate(PageLinks.coupon.create)}
            iconType={AppIconType.ADD}
            name={"Create"}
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
            onChange: async (page, nextPageSize) => {
              setPagination(page, nextPageSize);
            },
          }}
        />
      </div>
    </PageTemplate>
  );
}

export default CouponPage;
