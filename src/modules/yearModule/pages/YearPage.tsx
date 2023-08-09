import React, { useContext, useEffect } from "react";

import { PageTemplate } from "templates";
import { TableComponent } from "components";

import { YearTableColumns } from "../components";
import { YearContext } from "../context";

function YearPage() {
  const {
    years,
    isLoading,
    handlers: { getYearsHandler },
  } = useContext(YearContext);
  const YearTable = YearTableColumns();

  useEffect(() => {
    getYearsHandler();
  }, []);
  return (
    <PageTemplate
      title={"Year"}
      breadcrumb={[
        {
          name: "Year",
        },
      ]}
    >
      <TableComponent
        loading={{
          isLoading: isLoading,
        }}
        column={YearTable}
        dataSource={years}
      />
    </PageTemplate>
  );
}

export default YearPage;
