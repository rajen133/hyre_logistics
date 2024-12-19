import React, { useContext, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";

import { PageTemplate } from "templates";
import {
  AuthWrapper,
  FilterComponent,
  MyButton,
  TableComponent,
} from "components";

import { GradeContext } from "../context";
import { GradeTableColumns } from "../components";
import { IconTypeEnum, BusinessPermissionEnum } from "interfaces";
import { PageLinks } from "routes";
import { usePageQueryHook } from "hooks";
import { AppContext } from "context";

function GradePage() {
  const {
    grades,
    isLoading,
    handlers: { getGradeHandler, setGradePriorityHandler },
  } = useContext(GradeContext);
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const navigate = useNavigate();
  const { stream_id, level_id } = usePageQueryHook();
  const query = {
    stream_id,
    level_id,
  };
  const GradeTable = GradeTableColumns(query);

  useEffect(() => {
    getGradeHandler(query);
  }, [level_id, stream_id]);
  return (
    <PageTemplate
      title={"Grade"}
      breadcrumb={[
        {
          name: "Setup",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <FilterComponent
          inputFields={{
            haveIdenticalStreamFilter: true,
            haveIdenticalLevelFilter: true,
          }}
          configuration={{
            showInLineFilterButton: true,
            doSubmitOnChange: true,
            inputNumberColumns: 4,
            filterRightChildren: (
              <div className={"flex justify-end gap-2"}>
                <AuthWrapper
                  hideChild
                  business_permission={
                    BusinessPermissionEnum.GRADE_ASSIGN_SUBJECT
                  }
                >
                  <MyButton
                    isOutline
                    size={"sm"}
                    name={"Replicate Subject"}
                    iconType={IconTypeEnum.COPY}
                    onClick={() => navigate(PageLinks.grade.replicateSubject)}
                  />
                </AuthWrapper>
                {!profileDetails?.local_level_managed && (
                  <AuthWrapper
                    hideChild
                    business_permission={BusinessPermissionEnum.GRADE_CREATE}
                  >
                    <MyButton
                      size={"sm"}
                      colorType={"dark_blue"}
                      name={"Add"}
                      iconType={IconTypeEnum.ADD}
                      onClick={() => navigate(PageLinks.grade.createGrade)}
                    />
                  </AuthWrapper>
                )}
              </div>
            ),
          }}
        />
        <TableComponent
          loading={{
            isLoading: isLoading,
          }}
          draggable={{
            isDraggable: true,
            onDragEnd(payload) {
              setGradePriorityHandler(
                payload?.map((e) => {
                  return {
                    priority: e?.priority,
                    grade_id: e?.data?.id,
                  };
                }),
              );
            },
          }}
          column={GradeTable}
          dataSource={grades}
        />
        <Outlet />
      </div>
    </PageTemplate>
  );
}

export default GradePage;
