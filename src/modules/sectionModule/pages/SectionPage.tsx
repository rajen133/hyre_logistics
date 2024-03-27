import React, { useContext, useEffect } from "react";

import { Outlet, useNavigate } from "react-router-dom";

import { AuthWrapper, MyButton, TableComponent } from "components";
import { IconTypeEnum, BusinessPermissionEnum } from "interfaces";
import { PageTemplate } from "templates";
import { PageLinks } from "routes";

import { SectionContext } from "../context";
import { SectionTableColumns } from "../components";

function SectionPage() {
  const navigate = useNavigate();
  const {
    sections,
    isLoading,
    handlers: { getSectionsHandler, setSectionPriorityHandler },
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
          name: "Setup",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-end"}>
          <AuthWrapper
            hideChild
            business_permission={BusinessPermissionEnum.SECTION_CREATE}
          >
            <MyButton
              isOutline
              colorType={"primary"}
              name={"Add"}
              size={"sm"}
              iconType={IconTypeEnum.ADD}
              onClick={() => navigate(PageLinks.section.createSection)}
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
              setSectionPriorityHandler(
                payload?.map((e) => {
                  return {
                    priority: e?.priority,
                    section_id: e?.data?.id,
                  };
                }),
              );
            },
          }}
          column={SectionTable}
          dataSource={sections}
        />
        <Outlet />
      </div>
    </PageTemplate>
  );
}

export default SectionPage;
