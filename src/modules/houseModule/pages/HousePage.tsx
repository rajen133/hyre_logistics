import React, { useContext, useEffect } from "react";

import { PageTemplate } from "templates";
import { TableComponent } from "components";

import { HouseContext } from "../context";
import { HouseTableColumns } from "../components";

function HousePage() {
  const {
    houses,
    isLoading,
    handlers: { getHousesHandler },
  } = useContext(HouseContext);
  const HouseTable = HouseTableColumns();

  useEffect(() => {
    getHousesHandler();
  }, []);
  return (
    <PageTemplate
      title={"House"}
      breadcrumb={[
        {
          name: "House",
        },
      ]}
    >
      <TableComponent
        loading={{
          isLoading: isLoading,
        }}
        column={HouseTable}
        dataSource={houses}
      />
    </PageTemplate>
  );
}

export default HousePage;
