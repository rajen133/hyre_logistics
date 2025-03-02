import React, { useContext, useEffect } from "react";
import { MyButton, MyMoreOption, MyTable, PageTemplate } from "components";
import { PageLinks } from "constant";
import { AppIconType, ITableColumns, IVendor } from "interfaces";
import { VendorContext } from "../context";
import { useQueryParams } from "hooks";
import { useNavigate } from "react-router-dom";

function VendorPage() {
  const { isLoading, lists, getListHandler, toggleVisibility, deleteHandler } =
    useContext(VendorContext);
  const { isActiveList } = useQueryParams();
  const navigate = useNavigate();

  // TODO: fix active inactive
  const fetchHandler = async () => {
    await getListHandler({
      active: isActiveList,
    });
  };
  useEffect(() => {
    (async () => {
      await fetchHandler();
    })();
  }, [isActiveList]);

  const TableColumns: ITableColumns<IVendor>[] = [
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
                        await fetchHandler();
                      },
                    },
                  );
                },
              },
              {
                label: "Edit",
                onClick: () => {
                  navigate(PageLinks.vendor.edit(record?._id));
                },
              },
              {
                label: "Delete",
                onClick: async () => {
                  await deleteHandler(record?._id, {
                    onSuccess: async () => {
                      await fetchHandler();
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
      breadcrumb={[
        {
          path: PageLinks.dashboard.list,
          name: "Home",
        },
      ]}
      backLink={PageLinks.dashboard.list}
      title={"Vendor"}
      titleRightButton={
        <>
          <MyButton
            onClick={() => navigate(PageLinks.vendor.create)}
            iconType={AppIconType.ADD}
          />
        </>
      }
    >
      <div>
        <MyTable
          isLoading={isLoading}
          columns={TableColumns}
          data={lists?.docs}
        />
      </div>
    </PageTemplate>
  );
}

export default VendorPage;
