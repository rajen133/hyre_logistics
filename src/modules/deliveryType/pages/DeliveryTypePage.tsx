import React from "react";
import { MyButton, MyTable, PageTemplate } from "components";
import { PageLinks } from "constant";
import { AppIconType, IDeliveryType, ITableColumns } from "interfaces";

function DeliveryTypePage() {
  const DeliveryTypeData: IDeliveryType[] = [
    {
      _id: "1",
      name: "Premium",
      benefits: ["Fast", "Reliable"],
      description: "Premium",
    },
    {
      _id: "2",
      name: "Light",
      benefits: ["Fast", "Reliable"],
      description: "light",
    },
  ];
  const TableColumns: ITableColumns<IDeliveryType>[] = [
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
      render: (value) => {
        return <span>More</span>;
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
      title={"Delivery Type"}
      titleRightButton={
        <>
          <MyButton iconType={AppIconType.ADD} />
        </>
      }
    >
      <div>
        <MyTable columns={TableColumns} data={DeliveryTypeData} />
      </div>
    </PageTemplate>
  );
}

export default DeliveryTypePage;
