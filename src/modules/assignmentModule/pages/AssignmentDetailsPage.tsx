import React, { useContext, useEffect } from "react";
import { Outlet, useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { ParamsStringEnum } from "interfaces";
import { TabComponent } from "components";

import { AssignmentContext } from "../context";

function AssignmentDetails() {
  const params = useParams<ParamsStringEnum>();
  const id = params?.id;
  const {
    isDetailsLoading,
    handlers: { getAssignmentDetailsHandler },
  } = useContext(AssignmentContext);

  useEffect(() => {
    if (!id) return;
    getAssignmentDetailsHandler(id, { with_submission: true });
  }, [id]);

  return (
    <PageTemplate
      breadcrumb={[
        {
          name: "Assignment",
        },
        {
          name: "Details",
        },
      ]}
      title={"Assignment Details"}
    >
      <div
        className={"flex flex-col gap-5 h-full overflow-y-scroll hideScroll"}
      >
        <TabComponent
          tabs={[
            {
              title: "Details",
              pathName: PageLinks.assignments.details(id),
            },
            {
              title: "Submission",
              pathName: PageLinks.assignments.submission(id),
            },
          ]}
        />
        <Outlet />
      </div>
    </PageTemplate>
  );
}

export default AssignmentDetails;
