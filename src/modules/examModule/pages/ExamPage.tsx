import React, { useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { PageTemplate } from "templates";
import {
  AuthWrapper,
  FilterComponent,
  MyButton,
  TableComponent,
} from "components";
import { IconTypeEnum, BusinessPermissionEnum } from "interfaces";
import { usePageQueryHook } from "hooks";
import { PageLinks } from "routes";

import { ExamColumns } from "../components";
import { DataContext } from "../context";

function ExamPage() {
  const navigate = useNavigate();
  const {
    lists,
    isLoading,
    handlers: { getListsHandler, setExamPriorityHandler },
  } = useContext(DataContext);
  const { exam_type_id } = usePageQueryHook();
  const query = {
    exam_type_id,
  };
  const ExamTypesTable = ExamColumns(query);

  useEffect(() => {
    getListsHandler(query);
  }, [exam_type_id]);
  return (
    <PageTemplate
      title={"Exam"}
      breadcrumb={[
        {
          name: "Examination",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <FilterComponent
          inputFields={{
            haveExamTypeFilter: true,
          }}
          configuration={{
            showInLineFilterButton: true,
            doSubmitOnChange: true,
            filterRightChildren: (
              <AuthWrapper
                hideChild
                business_permission={BusinessPermissionEnum.EXAMINATION_CREATE}
              >
                <MyButton
                  size={"sm"}
                  colorType={"dark_blue"}
                  name={"Add"}
                  iconType={IconTypeEnum.ADD}
                  onClick={() => navigate(PageLinks.exam.createExam)}
                />
              </AuthWrapper>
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
              setExamPriorityHandler(
                payload?.map((e) => {
                  return {
                    priority: e?.priority,
                    exam_id: e?.data?.id,
                  };
                }),
              );
            },
          }}
          column={ExamTypesTable}
          dataSource={lists}
        />
      </div>
    </PageTemplate>
  );
}

export default ExamPage;
