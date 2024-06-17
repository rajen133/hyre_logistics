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
    const lists = !isStudentRole
      ? assignments
      : assignments?.filter((e) => e?.status == activeTab);

    return {
      lists,
      count: {
        pending: assignments?.filter(
          (e) => e?.status == AssignmentStatusEnum.PENDING,
        )?.length,
        done: assignments?.filter((e) => e?.status == AssignmentStatusEnum.DONE)
          ?.length,
        redo: assignments?.filter((e) => e?.status == AssignmentStatusEnum.REDO)
          ?.length,
        rejected: assignments?.filter(
          (e) => e?.status == AssignmentStatusEnum.REJECTED,
        )?.length,
        submitted: assignments?.filter(
          (e) => e?.status == AssignmentStatusEnum.SUBMITTED,
        )?.length,
      },
    };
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
            doSubmitOnChange: true,
            filterRightChildren: (
              <>
                <AuthWrapper
                  hideChild
                  business_permission={BusinessPermissionEnum.ASSIGNMENT_CREATE}
                >
                  <MyButton
                    size={"sm"}
                    colorType={"dark_blue"}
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
                count: assignmentLists?.count?.pending,
              },
              {
                title: "Redo",
                pathName: String(AssignmentStatusEnum.REDO),
                count: assignmentLists?.count?.redo,
              },
              {
                title: "Submitted",
                pathName: String(AssignmentStatusEnum.SUBMITTED),
                count: assignmentLists?.count?.submitted,
              },
              {
                title: "Rejected",
                pathName: String(AssignmentStatusEnum.REJECTED),
                count: assignmentLists?.count?.rejected,
              },
              {
                title: "Done",
                pathName: String(AssignmentStatusEnum.DONE),
                count: assignmentLists?.count?.done,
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
          dataSource={assignmentLists?.lists}
        />
      </div>
    </PageTemplate>
  );
}

export default AssignmentPage;
