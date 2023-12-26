import React, { useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { PageTemplate } from "templates";
import { MyButton, TableComponent } from "components";
import { IconTypeEnum } from "interfaces";
import { PageLinks } from "routes";
import { EventContext } from "../context";
import { EventTableColumns } from "../components";

function EventPage() {
  const navigate = useNavigate();
  const {
    events,
    isLoading,
    handlers: { getEventHandler },
  } = useContext(EventContext);
  useEffect(() => {
    getEventHandler();
  }, []);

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
        <div className={"flex justify-end"}>
          <MyButton
            colorType={"primary"}
            name={"New Event"}
            iconType={IconTypeEnum.ADD}
            onClick={() => navigate(PageLinks.event.create)}
          />
        </div>
        <TableComponent
          loading={{
            isLoading: isLoading,
          }}
          column={EventTableColumns()}
          dataSource={events}
        />
      </div>
    </PageTemplate>
  );
}

export default EventPage;
