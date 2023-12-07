import React from "react";

import { useNavigate } from "react-router-dom";

import { PageTemplate } from "templates";
import { MyButton } from "components";
import { IconTypeEnum } from "interfaces";
import { PageLinks } from "routes";

function EventPage() {
  const navigate = useNavigate();

  return (
    <PageTemplate
      title={"Calendar"}
      breadcrumb={[
        {
          name: "Calendar",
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
      </div>
    </PageTemplate>
  );
}

export default EventPage;
