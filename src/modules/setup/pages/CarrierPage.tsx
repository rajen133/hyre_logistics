import React, { useContext, useEffect, useState } from "react";
import {
  EmptyMessageComponent,
  MyButton,
  MyConfirm,
  MyMoreOption,
  MyTable,
  PageTemplate,
  UserProfileCard,
} from "components";
import { PageLinks } from "constant";
import { AccessPolicyEnum, AppIconType, CarrierInterface, ITableColumns } from "interfaces";
import { CarrierContext } from "../context";
import { useAuthorization, usePaginationQuery, useQueryParams } from "hooks";
import { useNavigate } from "react-router-dom";

function CarrierPage() {
  const { isLoading, lists, getListHandler, toggleVisibility, deleteHandler } =
    useContext(CarrierContext);
  const { getResponsiveBackLink, isActiveList } = useQueryParams();
  const navigate = useNavigate();
  const { canAccessRequirement } = useAuthorization();
  const [searchValue, setSearchValue] = useState("");
  const { page, pageSize, handlePaginationChange, resetPagination } = usePaginationQuery();
  const canCreateCarrier = canAccessRequirement(AccessPolicyEnum.CREATE_CARRIER);
  const canUpdateCarrier = canAccessRequirement(AccessPolicyEnum.UPDATE_CARRIER);
  const canDeleteCarrier = canAccessRequirement(AccessPolicyEnum.DELETE_CARRIER);
  const canToggleCarrier = canAccessRequirement(AccessPolicyEnum.TOGGLE_CARRIER_ACTIVE);

  useEffect(() => {
    resetPagination();
  }, [isActiveList]);

  const fetchHandler = async (page?: number, search?: string, nextPageSize: number = pageSize) => {
    await getListHandler({
      toggleStatus: isActiveList ? "on" : "off",
      name: search ?? searchValue,
      page: page,
      pageSize: nextPageSize,
      havePagination: true,
    });
  };
  useEffect(() => {
    (async () => {
      await fetchHandler(page, searchValue, pageSize);
    })();
  }, [isActiveList, page, pageSize]);

  const TableColumns: ITableColumns<CarrierInterface>[] = [
    {
      title: "Name",
      render: (value, record, index) => {
        return <UserProfileCard profile={record?.logo} name={{ first: record?.name }} />;
      },
    },

    {
      title: "Description",
      dataIndex: "description",
    },
    {
      title: "More",
      render: (value, record) => {
        const items = [
          canToggleCarrier
            ? {
                label: record?.isActive ? "Inactive" : "Active",
                onClick: async () => {
                  await toggleVisibility(record?._id, record?.isActive ? "off" : "on", {
                    onSuccess: async () => {
                      await fetchHandler(page, searchValue);
                    },
                  });
                },
              }
            : null,
          canUpdateCarrier
            ? {
                label: "Edit",
                onClick: () => {
                  navigate(PageLinks.carrier.edit(record?._id));
                },
              }
            : null,
          canDeleteCarrier
            ? {
                label: "Delete",
                onClick: async () => {
                  MyConfirm({
                    title: "Delete carrier?",
                    content: "This action cannot be undone.",
                    okText: "Delete",
                    cancelText: "Cancel",
                    okButtonProps: { danger: true },
                    cancelButtonProps: { type: "default" },
                    onOk: async () => {
                      await deleteHandler(record?._id, {
                        onSuccess: async () => {
                          await fetchHandler(page, searchValue);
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
      title={"Carrier"}
      titleRightChildren={
        <div className={"flex items-center gap-3"}>
          {canCreateCarrier ? (
            <MyButton
              name={"Add"}
              size={"middle"}
              variant={"outlined"}
              onClick={() => navigate(PageLinks.carrier.create)}
              iconType={AppIconType.ADD}
            />
          ) : null}
        </div>
      }
    >
      <div className="h-full min-h-0 flex flex-col">
        {isLoading || lists?.docs?.length ? (
          <MyTable
            isLoading={isLoading}
            showSerialNumber
            columns={TableColumns}
            data={lists?.docs}
            pagination={{
              currentPage: page,
              pageSize,
              onChange: (page, nextPageSize) => {
                handlePaginationChange(page, nextPageSize);
              },
              totalDocs: lists?.totalDocs,
            }}
          />
        ) : (
          <EmptyMessageComponent />
        )}
      </div>
    </PageTemplate>
  );
}

export default CarrierPage;
