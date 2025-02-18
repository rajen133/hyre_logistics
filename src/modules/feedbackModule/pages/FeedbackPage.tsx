import React, { useContext, useEffect, useMemo, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";

import { MyButton, TabComponent, TableComponent } from "components";
import { PageTemplate } from "templates";
import {
  FeedbackSuggestionTypeEnum,
  IconTypeEnum,
  RoleTypeEnum,
} from "interfaces";

import { FeedbackSuggestionContext } from "context";
import { FeedbackTableColumn } from "../components";
import { PageLinks } from "routes";
import { useAuthorizationHook } from "hooks";

function FeedbackPage() {
  const [activeTab, setActiveTab] = useState<FeedbackSuggestionTypeEnum>(
    FeedbackSuggestionTypeEnum.SUGGESTION,
  );
  const navigate = useNavigate();
  const { checkRoleType } = useAuthorizationHook();
  const isStudent = checkRoleType([RoleTypeEnum.STUDENT]);

  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(FeedbackSuggestionContext);

  useEffect(() => {
    getListsHandler();
  }, []);
  const filterLists = useMemo(() => {
    return lists?.filter((e) => e?.type === activeTab);
  }, [activeTab, lists]);
  const TableColumn = FeedbackTableColumn();
  return (
    <PageTemplate title={"Feedbacks & Suggestions"}>
      <div className={"flex flex-col gap-5"}>
        {isStudent && (
          <div className={"flex justify-end"}>
            <MyButton
              size={"sm"}
              colorType={"dark_blue"}
              name={"Add"}
              iconType={IconTypeEnum.ADD}
              onClick={() => {
                navigate(PageLinks.feedbackSuggestion.create);
              }}
            />
          </div>
        )}
        <TabComponent
          tabs={[
            {
              title: "Suggestions",
              pathName: FeedbackSuggestionTypeEnum?.SUGGESTION,
            },
            {
              title: "Academic Feedbacks",
              pathName: FeedbackSuggestionTypeEnum?.ACADEMIC_FEEDBACK,
            },
          ]}
          control={"state"}
          stateControl={{
            activeTab: activeTab,
            setActiveTabHandler(name: any) {
              setActiveTab(name);
            },
          }}
        />
        <TableComponent
          onRowClickHandler={(key, data) => {
            navigate(PageLinks.feedbackSuggestion.details(data?.id));
          }}
          loading={{ isLoading }}
          column={TableColumn}
          dataSource={filterLists}
        />
        <Outlet />
      </div>
    </PageTemplate>
  );
}

export default FeedbackPage;
