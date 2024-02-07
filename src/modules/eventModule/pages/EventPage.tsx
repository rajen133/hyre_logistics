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
  const { event_type, event_target, date } = usePageQueryHook();
  const {
    events,
    isLoading,
    handlers: { getEventHandler },
  } = useContext(EventContext);
  const query = {
    event_type: event_type,
    target: event_target,
    date: date,
  };
  useEffect(() => {
    getEventHandler(query);
  }, [event_target, event_type, date]);

  return (
    <PageTemplate
      title={"Calendar"}
      breadcrumb={[
        {
          name: "Event",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-between items-center"}>
          <FilterComponent haveEventTarget haveEventType haveDateFilter />
          <AuthWrapper hideChild permission={BusinessPermissionEnum.EVENT_VIEW}>
            <MyButton
              colorType={"primary"}
              name={"New Event"}
              iconType={IconTypeEnum.ADD}
              onClick={() => navigate(PageLinks.event.create)}
            />
          </AuthWrapper>
        </div>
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
