import React from "react";
import { PageTemplate, TableComponent } from "components";
import { PageLinks } from "constant";
import { IDeliveryType, ITableColumns } from "interfaces";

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
      breadcrumb={[
        {
          path: PageLinks.dashboard.list,
          name: "Home",
        },
      ]}
      backLink={PageLinks.dashboard.list}
      title={"Delivery Type"}
    >
      <div>
        <TableComponent columns={TableColumns} data={DeliveryTypeData} />
      </div>
    </PageTemplate>
  );
}

export default DeliveryTypePage;
