import React, { useContext, useEffect } from "react";
import { MyButton, MyConfirm, MyMoreOption, MyTable, PageTemplate } from "components";
import { PageLinks } from "constant";
import {
  AccessPolicyEnum,
  AppIconType,
  CouponDiscountTypeEnum,
  ICoupon,
  ITableColumns,
} from "interfaces";
import { CouponContext } from "../context";
import { useAuthorization, usePaginationQuery, useQueryParams } from "hooks";
import { useNavigate } from "react-router-dom";
import moment from "moment";

function CouponPage() {
  const couponContext = useContext(CouponContext);
  const { isLoading, lists } = couponContext;
  const { getResponsiveBackLink, isActiveList } = useQueryParams();
  const navigate = useNavigate();
  const { canAccessRequirement } = useAuthorization();
  const { page, pageSize, handlePaginationChange, resetPagination } = usePaginationQuery();
  const canCreateCoupon = canAccessRequirement(AccessPolicyEnum.CREATE_COUPON);
  const canUpdateCoupon = canAccessRequirement(AccessPolicyEnum.UPDATE_COUPON);
  const canDeleteCoupon = canAccessRequirement(AccessPolicyEnum.DELETE_COUPON);
  const canToggleCoupon = canAccessRequirement(AccessPolicyEnum.TOGGLE_COUPON_ACTIVE);

  useEffect(() => {
    resetPagination();
  }, [isActiveList]);

  const fetchHandler = async (nextPage = page, nextPageSize = pageSize) => {
    await couponContext.getListHandler({
      toggleStatus: isActiveList ? "on" : "off",
      page: nextPage,
      pageSize: nextPageSize,
      havePagination: true,
    });
  };
  useEffect(() => {
    void fetchHandler(page, pageSize);
  }, [isActiveList, page, pageSize]);

  const TableColumns: ITableColumns<ICoupon>[] = [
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
        const items = [
          canToggleCoupon
            ? {
                label: record?.isActive ? "Inactive" : "Active",
                onClick: async () => {
                  await couponContext.toggleVisibility(
                    record?._id,
                    record?.isActive ? "off" : "on",
                    {
                      onSuccess: async () => {
                        await fetchHandler(page, pageSize);
                      },
                    }
                  );
                },
              }
            : null,
          canUpdateCoupon
            ? {
                label: "Edit",
                onClick: () => {
                  navigate(PageLinks.coupon.edit(record?._id));
                },
              }
            : null,
          canDeleteCoupon
            ? {
                label: "Delete",
                onClick: async () => {
                  MyConfirm({
                    title: "Delete coupon?",
                    content: "This action cannot be undone.",
                    okText: "Delete",
                    cancelText: "Cancel",
                    okButtonProps: { danger: true },
                    cancelButtonProps: { type: "default" },
                    onOk: async () => {
                      await couponContext.deleteHandler(record?._id, {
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
      title={"Coupon"}
      titleRightChildren={
        canCreateCoupon ? (
          <MyButton
            size={"middle"}
            variant={"outlined"}
            onClick={() => navigate(PageLinks.coupon.create)}
            iconType={AppIconType.ADD}
            name={"Create"}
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

export default CouponPage;
