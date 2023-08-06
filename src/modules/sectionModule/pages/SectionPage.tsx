import React, { useContext, useEffect } from "react";

import { PageTemplate } from "templates";
import { TableComponent } from "components";

import { SectionContext } from "../context";
import { SectionTableColumns } from "../components";

function SectionPage() {
  const {
    sections,
    isLoading,
    handlers: { getSectionsHandler },
  } = useContext(SectionContext);
  const SectionTable = SectionTableColumns();

  useEffect(() => {
    getSectionsHandler();
  }, []);
  return (
    <PageTemplate
      title={"Section"}
      breadcrumb={[
        {
          name: "Section",
        },
      ]}
    >
      <TableComponent
        loading={{
          isLoading: isLoading,
        }}
        column={SectionTable}
        dataSource={sections}
      />
    </PageTemplate>
  );
}

export default SectionPage;
