import React, { useContext, useEffect } from "react";
import { Outlet, useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { ParamsStringEnum, RoleTypeEnum } from "interfaces";
import { TabComponent } from "components";

import { AssignmentContext } from "../context";
import { useAuthorizationHook } from "hooks";

function AssignmentDetails() {
  const params = useParams<ParamsStringEnum>();
  const id = params?.id;
  const { checkRoleType } = useAuthorizationHook();
  const isStudentRole = checkRoleType(RoleTypeEnum.STUDENT);
  const {
    handlers: { getAssignmentDetailsHandler },
  } = useContext(AssignmentContext);

  useEffect(() => {
    if (!id) return;
    getAssignmentDetailsHandler(id, { with_submission: true });
  }, [id]);

  return (
    <PageTemplate
      haveBackPath={{
        path: PageLinks.assignments.listAssignment,
        name: "Assignments",
      }}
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
            !isStudentRole && {
              title: "Submission",
              pathName: PageLinks.assignments.submission(id),
            },
            isStudentRole && {
              title: "My Work",
              pathName: PageLinks.assignments.myWork(id),
            },
          ]}
        />
        <Outlet />
      </div>
    </PageTemplate>
  );
}

export default AssignmentDetails;
