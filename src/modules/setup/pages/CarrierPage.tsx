import React, { useContext, useEffect, useState } from "react";
import {
  EmptyMessageComponent,
  MyButton,
  MyInput,
  MyMoreOption,
  MyTable,
  PageTemplate,
  UserProfileCard,
} from "components";
import { PageLinks } from "constant";
import { AppIconType, CarrierInterface, ITableColumns } from "interfaces";
import { CarrierContext } from "../context";
import { usePaginationQuery, useQueryParams } from "hooks";
import { useNavigate } from "react-router-dom";
import { Form, Formik } from "formik";
import { getSerialNumber } from "utils";

function CarrierPage() {
  const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];
  const { isLoading, lists, getListHandler, toggleVisibility, deleteHandler } =
    useContext(CarrierContext);
  const { getResponsiveBackLink, isActiveList } = useQueryParams();
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState("");
  const { page, pageSize, handlePaginationChange, resetPagination } = usePaginationQuery({
    pageSizeOptions: PAGE_SIZE_OPTIONS,
  });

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
      title: "S.N.",
      render: (value, record, index) => {
        return `${getSerialNumber(index, page, pageSize)}.`;
      },
    },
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
        return (
          <MyMoreOption
            items={[
              {
                label: record?.isActive ? "Inactive" : "Active",
                onClick: async () => {
                  await toggleVisibility(record?._id, record?.isActive ? "off" : "on", {
                    onSuccess: async () => {
                      await fetchHandler(page, searchValue);
                    },
                  });
                },
              },
              {
                label: "Edit",
                onClick: () => {
                  navigate(PageLinks.carrier.edit(record?._id));
                },
              },
              {
                label: "Delete",
                onClick: async () => {
                  await deleteHandler(record?._id, {
                    onSuccess: async () => {
                      await fetchHandler(page, searchValue);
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
      title={"Carrier"}
      titleRightChildren={
        <div className={"flex items-center gap-3"}>
          <MyButton
            name={"Add"}
            size={"middle"}
            variant={"outlined"}
            onClick={() => navigate(PageLinks.carrier.create)}
            iconType={AppIconType.ADD}
          />
        </div>
      }
    >
      <div className="h-full min-h-0 flex flex-col">
        {isLoading || lists?.docs?.length ? (
          <MyTable
            isLoading={isLoading}
            columns={TableColumns}
            data={lists?.docs}
            pagination={{
              currentPage: page,
              pageSize,
              pageSizeOptions: PAGE_SIZE_OPTIONS,
              showSizeChanger: true,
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
