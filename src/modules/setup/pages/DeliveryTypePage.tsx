import React, { useContext, useEffect } from "react";
import { MyButton, MyConfirm, MyMoreOption, MyTable, PageTemplate } from "components";
import { PageLinks } from "constant";
import { AccessPolicyEnum, AppIconType, IDeliveryType, ITableColumns } from "interfaces";
import { DeliveryTypeContext } from "../context";
import { useAuthorization, usePaginationQuery, useQueryParams } from "hooks";
import { useNavigate } from "react-router-dom";

function DeliveryTypePage() {
  const { isLoading, lists, getListHandler, toggleVisibility, deleteHandler } =
    useContext(DeliveryTypeContext);
  const { getResponsiveBackLink, isActiveList } = useQueryParams();
  const navigate = useNavigate();
  const { canAccessRequirement } = useAuthorization();
  const { page, pageSize, handlePaginationChange, resetPagination } = usePaginationQuery();
  const canCreateDeliveryType = canAccessRequirement(AccessPolicyEnum.CREATE_DELIVERY_TYPE);
  const canUpdateDeliveryType = canAccessRequirement(AccessPolicyEnum.UPDATE_DELIVERY_TYPE);
  const canDeleteDeliveryType = canAccessRequirement(AccessPolicyEnum.DELETE_DELIVERY_TYPE);
  const canToggleDeliveryType = canAccessRequirement(AccessPolicyEnum.TOGGLE_DELIVERY_TYPE_ACTIVE);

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
      title: "Name",
      dataIndex: "name",
    },
    {
      title: "More",
      render: (value, record) => {
        const items = [
          canToggleDeliveryType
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
          canUpdateDeliveryType
            ? {
                label: "Edit",
                onClick: () => {
                  navigate(PageLinks.deliveryType.edit(record?._id));
                },
              }
            : null,
          canDeleteDeliveryType
            ? {
                label: "Delete",
                onClick: async () => {
                  MyConfirm({
                    title: "Delete delivery type?",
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
      title={"Delivery Type"}
      titleRightChildren={
        canCreateDeliveryType ? (
          <MyButton
            size={"middle"}
            variant={"outlined"}
            name={"Create"}
            onClick={() => navigate(PageLinks.deliveryType.create)}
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

export default DeliveryTypePage;
