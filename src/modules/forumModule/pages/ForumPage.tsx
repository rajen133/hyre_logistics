import React, { useContext, useEffect } from "react";
import { PageTemplate } from "templates";
import { MyButton, TabComponent } from "components";
import { Outlet, useNavigate } from "react-router-dom";
import { PageLinks } from "routes";
import { ForumContext } from "../context";
import { IconTypeEnum } from "interfaces";

function ForumPage() {
  const navigate = useNavigate();
  const {
    forums,
    handlers: { getForumHandler },
  } = useContext(ForumContext);
  useEffect(() => {
    if (!forums?.length) {
      getForumHandler();
    }
  }, []);
  return (
    <PageTemplate title={"Forum"}>
      <div className={"flex flex-col gap-2"}>
        <div className={"flex justify-end"}>
          <MyButton
            name={"Ask Question"}
            size={"sm"}
            isOutline
            onClick={() => navigate(PageLinks.forum.create)}
            iconType={IconTypeEnum.QUESTION}
          />
        </div>
        <TabComponent
          tabs={[
            {
              title: "Queries",
              pathName: PageLinks.forum.list,
            },
            {
              title: "My Queries",
              pathName: PageLinks.forum.my_list,
            },
          ]}
        />
        <Outlet />
      </div>
    </PageTemplate>
  );
}

export default ForumPage;
