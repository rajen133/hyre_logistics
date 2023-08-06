import React, { useContext, useEffect } from "react";

import { PageTemplate } from "templates";
import { TableComponent } from "components";

import { GradeContext } from "../context";
import { GradeTableColumns } from "../components";

function GradePage() {
  const {
    grades,
    isLoading,
    handlers: { getGradeHandler },
  } = useContext(GradeContext);
  const GradeTable = GradeTableColumns();

  useEffect(() => {
    getGradeHandler();
  }, []);
  return (
    <PageTemplate
      title={"Grade"}
      breadcrumb={[
        {
          name: "Grade",
        },
      ]}
    >
      <TableComponent
        loading={{
          isLoading: isLoading,
        }}
        column={GradeTable}
        dataSource={grades}
      />
    </PageTemplate>
  );
}

export default GradePage;
