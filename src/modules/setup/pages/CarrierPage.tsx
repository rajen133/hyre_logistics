import React, { useContext, useEffect, useState } from "react";
import {
  EmptyMessageComponent,
  MyButton,
  MyInput,
  MyMoreOption,
  MyTable,
  PageTemplate,
} from "components";
import { PageLinks } from "constant";
import { AppIconType, CarrierInterface, ITableColumns } from "interfaces";
import { CarrierContext } from "../context";
import { useQueryParams } from "hooks";
import { useNavigate } from "react-router-dom";
import { Form, Formik } from "formik";

function CarrierPage() {
  const {
    isLoading,
    lists,
    getListHandler,
    toggleVisibility,
    deleteHandler,
    currentPage,
  } = useContext(CarrierContext);
  const { isActiveList } = useQueryParams();
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState("");

  const fetchHandler = async (page?: number, search?: string) => {
    await getListHandler({
      toggleStatus: isActiveList ? "on" : "off",
      name: search ?? searchValue,
      page: page,
      havePagination: true,
    });
  };
  useEffect(() => {
    (async () => {
      await fetchHandler(1, searchValue);
    })();
  }, [isActiveList]);

  const TableColumns: ITableColumns<CarrierInterface>[] = [
    {
      title: "S.N.",
      render: (value, record, index) => {
        return `${index + 1}.`;
      },
    },
    {
      title: "Name",
      dataIndex: "name",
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
                  await toggleVisibility(
                    record?._id,
                    record?.isActive ? "off" : "on",
                    {
                      onSuccess: async () => {
                        await fetchHandler(currentPage, searchValue);
                      },
                    },
                  );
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
                      await fetchHandler(currentPage, searchValue);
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
      backLink={PageLinks.dashboard.more}
      title={"Carrier"}
      titleRightChildren={
        <div className={"flex items-center gap-3"}>
          <Formik
            initialValues={{ search: "" }}
            onSubmit={async (values) => {
              const normalizedSearch = values?.search?.trim() || "";
              setSearchValue(normalizedSearch);
              await fetchHandler(1, normalizedSearch);
            }}
          >
            {({ submitForm }) => {
              return (
                <Form>
                  <MyInput
                    name={"search"}
                    inputType={"search"}
                    placeholder={"Search carrier"}
                    inputSize={"middle"}
                    onSearch={submitForm}
                  />
                </Form>
              );
            }}
          </Formik>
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
      <div>
        {isLoading || lists?.docs?.length ? (
          <MyTable
            isLoading={isLoading}
            columns={TableColumns}
            data={lists?.docs}
            pagination={{
              currentPage: currentPage,
              onChange: async (page) => {
                await fetchHandler(page, searchValue);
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
