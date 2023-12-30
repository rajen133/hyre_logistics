import React, { useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { PageTemplate } from "templates";
import { MyButton, TableComponent } from "components";
import { IconTypeEnum } from "interfaces";
import { PageLinks } from "routes";
import { NoticeContext } from "../context";
import { EventTableColumns } from "../components";

function NoticePage() {
  const navigate = useNavigate();
  const {
    notice,
    isLoading,
    handlers: { getNoticeHandler },
  } = useContext(NoticeContext);
  useEffect(() => {
    getNoticeHandler();
  }, []);

  return (
    <PageTemplate title={"Notice"}>
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-end"}>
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
          column={EventTableColumns()}
          dataSource={notice}
        />
      </div>
    </PageTemplate>
  );
}

export default NoticePage;
