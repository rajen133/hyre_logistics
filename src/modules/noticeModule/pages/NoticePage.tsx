import React, { useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { IconTypeEnum } from "interfaces";
import { usePageQueryHook } from "hooks";
import { FilterComponent, MyButton, TableComponent } from "components";

import { NoticeContext } from "../context";
import { EventTableColumns } from "../components";

function NoticePage() {
  const navigate = useNavigate();
  const {
    notice,
    isLoading,
    handlers: { getNoticeHandler },
  } = useContext(NoticeContext);
  const { notice_type, event_target, date } = usePageQueryHook();
  const query = {
    visibility: notice_type,
    target: event_target,
    date: date,
  };

  useEffect(() => {
    getNoticeHandler(query);
  }, [event_target, notice_type, date]);

  return (
    <PageTemplate title={"Notice"}>
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-between items-center"}>
          <FilterComponent haveEventTarget haveNoticeType haveDateFilter />
          <MyButton
            colorType={"primary"}
            name={"New Notice"}
            iconType={IconTypeEnum.ADD}
            onClick={() => navigate(PageLinks.notice.create)}
          />
        </div>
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
