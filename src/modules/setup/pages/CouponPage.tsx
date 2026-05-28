import React, { useContext, useEffect } from "react";
import { MyButton, MyConfirm, MyMoreOption, MyTable, PageTemplate } from "components";
import { PageLinks } from "constant";
import {
  AccessPolicyEnum,
  AppIconType,
  CouponDiscountTypeEnum,
  ICoupon,
  ITableColumns,
  CouponStatusEnum,
} from "interfaces";
import { CouponContext } from "../context";
import { useAuthorization, usePaginationQuery, useQueryParams } from "hooks";
import { useNavigate } from "react-router-dom";
import moment from "moment";

function CouponPage() {
  const formatCouponDateTime = (value?: string | Date) =>
    value ? moment(value).utcOffset(345).format("YYYY-MM-DD hh:mm A") : "-";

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

  const getInactiveCouponLabel = (record: ICoupon) => {
    return record?.status === CouponStatusEnum.EXPIRED ? "Expired" : "Archived";
  };

  const TableColumns: ITableColumns<ICoupon>[] = [
    {
      title: "Code",
      render: (value, record, index) => {
        return (
          <div className="flex items-start gap-2">
            <span className={"uppercase whitespace-nowrap"}>{record?.code}</span>
            {!isActiveList ? (
              <div
                className={`min-h-w-16 h-[22px] rounded-xl px-[5px] py-[3px] gap-[10px] text-xs font-medium leading-4 tracking-[0.6px] uppercase ${
                  record?.status === CouponStatusEnum.EXPIRED
                    ? "bg-[#FDE8E8] text-[#C81E1E]"
                    : "bg-[#FFF3D6] text-[#997700]"
                }`}
              >
                <span>{getInactiveCouponLabel(record)}</span>
              </div>
            ) : null}
          </div>
        );
      },
    },
    {
      title: "Valid From",
      render: (value, record, index) => {
        return (
          <span className={"whitespace-nowrap"}>{formatCouponDateTime(record?.validFrom)}</span>
        );
      },
    },
    {
      title: "Valid Until",
      render: (value, record, index) => {
        return (
          <span className={"whitespace-nowrap"}>{formatCouponDateTime(record?.validUntil)}</span>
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
        if (!isActiveList && record?.status === CouponStatusEnum.EXPIRED) {
          return null;
        }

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
