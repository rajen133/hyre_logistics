import React, { useContext, useEffect } from "react";

import { PageTemplate } from "templates";
import { TableComponent } from "components";

import { SubjectContext } from "../context";
import { SubjectTableColumns } from "../components";

function SubjectPage() {
  const {
    subjects,
    isLoading,
    handlers: { getSubjectsHandler },
  } = useContext(SubjectContext);
  const SubjectTable = SubjectTableColumns();

  useEffect(() => {
    getSubjectsHandler();
  }, []);
  return (
    <PageTemplate
      title={"Subject"}
      breadcrumb={[
        {
          name: "Subject",
        },
      ]}
    >
      <TableComponent
        loading={{
          isLoading: isLoading,
        }}
        column={SubjectTable}
        dataSource={subjects}
      />
    </PageTemplate>
  );
}

export default SubjectPage;
