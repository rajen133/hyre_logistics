import React, { useContext, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import { PageLinks } from "routes";
import { useAuthorizationHook, usePageQueryHook } from "hooks";
import { PageTemplate } from "templates";
import {
  AssignmentStatusEnum,
  BusinessPermissionEnum,
  IconTypeEnum,
  RoleTypeEnum,
} from "interfaces";
import {
  AuthWrapper,
  FilterComponent,
  MyButton,
  TabComponent,
  TableComponent,
} from "components";

import { AssignmentTableColumns } from "../components";
import { AssignmentContext } from "../context";

function AssignmentPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<any>(AssignmentStatusEnum.PENDING);
  const { grade_id, section_id, date, subject_id, level_id, stream_id } =
    usePageQueryHook();
  const { checkRoleType } = useAuthorizationHook();
  const isStudentRole = checkRoleType(RoleTypeEnum.STUDENT);
  const {
    assignments,
    isLoading,
    handlers: { getAssignmentHandler },
  } = useContext(AssignmentContext);
  const assignmentLists = useMemo(() => {
    return !isStudentRole
      ? assignments
      : assignments?.filter((e) => e?.status == activeTab);
  }, [assignments, activeTab]);

  const pageQuery = {
    grade_id,
    date,
    subject_id,
    section_id,
    level_id,
    stream_id,
    with_submission_count: true,
  };
  const AssignmentTable = AssignmentTableColumns(pageQuery);

  useEffect(() => {
    getAssignmentHandler(pageQuery);
  }, [grade_id, section_id, subject_id, level_id, stream_id, date]);
  return (
    <PageTemplate title={"Assignment"}>
      <div className={"flex flex-col gap-5"}>
        <FilterComponent
          inputFields={{
            haveGradeGroupFilter: true,
            haveSubjectFilter: true,
            haveDateFilter: true,
          }}
          configuration={{
            showInLineFilterButton: isStudentRole,
            hideSubmitValuesInQuery: false,
            inputNumberColumns: 4,
            filterRightChildren: (
              <>
                <AuthWrapper
                  hideChild
                  business_permission={BusinessPermissionEnum.ASSIGNMENT_CREATE}
                >
                  <MyButton
                    isOutline
                    size={"sm"}
                    colorType={"primary"}
                    name={"Add"}
                    iconType={IconTypeEnum.ADD}
                    onClick={() =>
                      navigate(PageLinks.assignments.createAssignment)
                    }
                  />
                </AuthWrapper>
              </>
            ),
          }}
        />
        {isStudentRole && (
          <TabComponent
            control={"state"}
            tabs={[
              {
                title: "Pending",
                pathName: String(AssignmentStatusEnum.PENDING),
              },
              {
                title: "Redo",
                pathName: String(AssignmentStatusEnum.REDO),
              },
              {
                title: "Submitted",
                pathName: String(AssignmentStatusEnum.SUBMITTED),
              },
              {
                title: "Rejected",
                pathName: String(AssignmentStatusEnum.REJECTED),
              },
              {
                title: "Done",
                pathName: String(AssignmentStatusEnum.DONE),
              },
            ]}
            stateControl={{
              activeTab: activeTab,
              setActiveTabHandler(name: any) {
                setActiveTab(name);
              },
            }}
          />
        )}
        <TableComponent
          onRowClickHandler={(key, data) =>
            navigate(
              isStudentRole
                ? PageLinks.assignments.myWork(data?.assignment_id)
                : PageLinks.assignments.submission(data?.id),
            )
          }
          loading={{
            isLoading: isLoading,
          }}
          column={AssignmentTable}
          dataSource={assignmentLists}
        />
      </div>
    </PageTemplate>
  );
}

export default AssignmentPage;
