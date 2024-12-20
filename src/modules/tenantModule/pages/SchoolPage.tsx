import React, { useContext, useEffect } from "react";

import { PageTemplate } from "templates";
import { TableComponent } from "components";

import { SchoolContext } from "../context";
import { TenantTableColumns } from "../components";

function SchoolPage() {
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(SchoolContext);
  useEffect(() => {
    getListsHandler({});
  }, []);

  return (
    <PageTemplate title={"School"}>
      <div className={"flex flex-col gap-5"}>
        <TableComponent
          loading={{
            isLoading: isLoading,
          }}
          column={TenantTableColumns({})}
          dataSource={lists}
        />
      </div>
    </PageTemplate>
  );
}

export default SchoolPage;
