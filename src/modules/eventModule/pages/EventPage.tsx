import React, { useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { PageTemplate } from "templates";
import {
  MyButton,
  TableComponent,
  FilterComponent,
  AuthWrapper,
} from "components";
import { IconTypeEnum, BusinessPermissionEnum } from "interfaces";
import { PageLinks } from "routes";
import { usePageQueryHook } from "hooks";

import { EventContext } from "../context";
import { EventTableColumns } from "../components";

function EventPage() {
  const navigate = useNavigate();
  const { event_type, event_target_id, date } = usePageQueryHook();
  const {
    events,
    isLoading,
    handlers: { getEventHandler },
  } = useContext(EventContext);
  const query = {
    event_type: event_type,
    target: event_target_id,
    date: date,
  };
  useEffect(() => {
    getEventHandler(query);
  }, [event_target_id, event_type, date]);

  return (
    <PageTemplate
      title={"Event"}
      breadcrumb={[
        {
          name: "Calendar",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <FilterComponent
          configuration={{
            inputNumberColumns: 5,
            doSubmitOnChange: true,
            filterRightChildren: (
              <AuthWrapper
                hideChild
                business_permission={BusinessPermissionEnum.EVENT_VIEW}
              >
                <MyButton
                  colorType={"dark_blue"}
                  name={"New Event"}
                  size={"sm"}
                  iconType={IconTypeEnum.ADD}
                  onClick={() => navigate(PageLinks.event.create)}
                />
              </AuthWrapper>
            ),
          }}
          inputFields={{
            haveEventTargetFilter: true,
            haveEventTypeFilter: true,
            haveDateFilter: true,
          }}
        />
        <TableComponent
          loading={{
            isLoading: isLoading,
          }}
          column={EventTableColumns(query)}
          dataSource={events}
        />
      </div>
    </PageTemplate>
  );
}

export default EventPage;
