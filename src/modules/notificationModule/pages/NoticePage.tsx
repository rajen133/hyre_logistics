import React, { useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { IconTypeEnum, BusinessPermissionEnum } from "interfaces";
import { usePageQueryHook } from "hooks";
import {
  AuthWrapper,
  FilterComponent,
  MyButton,
  TableComponent,
} from "components";

import { NoticeContext } from "../context";
import { EventTableColumns } from "../components";

function NoticePage() {
  const navigate = useNavigate();
  const {
    notice,
    isLoading,
    handlers: { getNoticeHandler },
  } = useContext(NoticeContext);
  const { notice_type_id, event_target_id, date } = usePageQueryHook();
  const query = {
    visibility: notice_type_id,
    target: event_target_id,
    date: date,
  };

  useEffect(() => {
    getNoticeHandler(query);
  }, [event_target_id, notice_type_id, date]);

  return (
    <PageTemplate
      title={"Notice"}
      breadcrumb={[
        {
          name: "Notification",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <FilterComponent
          inputFields={{
            haveEventTargetFilter: true,
            haveNoticeTypeFilter: true,
            haveDateFilter: true,
          }}
          configuration={{
            inputNumberColumns: 3,
            doSubmitOnChange: true,
            filterRightChildren: (
              <AuthWrapper
                hideChild
                business_permission={BusinessPermissionEnum.NOTICE_CREATE}
              >
                <MyButton
                  size={"sm"}
                  colorType={"dark_blue"}
                  name={"New Notice"}
                  iconType={IconTypeEnum.ADD}
                  onClick={() => navigate(PageLinks.notice.create)}
                />
              </AuthWrapper>
            ),
          }}
        />
        <TableComponent
          loading={{
            isLoading: isLoading,
          }}
          column={EventTableColumns(query)}
          dataSource={notice}
        />
      </div>
    </PageTemplate>
  );
}

export default NoticePage;
