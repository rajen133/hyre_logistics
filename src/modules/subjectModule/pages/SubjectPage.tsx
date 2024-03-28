import React, { useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { PageTemplate } from "templates";
import { AuthWrapper, MyButton, TableComponent } from "components";
import { IconTypeEnum, BusinessPermissionEnum } from "interfaces";
import { PageLinks } from "routes";

import { SubjectContext } from "../context";
import { SubjectTableColumns } from "../components";

function SubjectPage() {
  const navigate = useNavigate();
  const {
    subjects,
    isLoading,
    handlers: { getSubjectsHandler, setPriorityHandler },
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
          name: "Setup",
        },
        {
          name: "Subject",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-end"}>
          <AuthWrapper
            hideChild
            business_permission={BusinessPermissionEnum.SUBJECT_CREATE}
          >
            <MyButton
              isOutline
              colorType={"primary"}
              name={"Add"}
              size={"sm"}
              iconType={IconTypeEnum.ADD}
              onClick={() => navigate(PageLinks.subject.createSubject)}
            />
          </AuthWrapper>
        </div>
        <TableComponent
          loading={{
            isLoading: isLoading,
          }}
          draggable={{
            isDraggable: true,
            onDragEnd(payload) {
              setPriorityHandler(
                payload?.map((e) => {
                  return {
                    priority: e?.priority,
                    subject_id: e?.data?.id,
                  };
                }),
              );
            },
          }}
          column={SubjectTable}
          dataSource={subjects}
        />
      </div>
    </PageTemplate>
  );
}

export default SubjectPage;
