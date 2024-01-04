import React, { useContext } from "react";

import { useNavigate } from "react-router-dom";
import moment from "moment";

import {
  EventInterface,
  EventTypeEnum,
  TableColumnInterface,
} from "interfaces";
import { MyMoreOptionButton } from "components";
import { PageLinks } from "routes";

import { EventContext } from "../context";
import { decodeEventTargetHandler } from "../helpers";

function EventTableColumn(query: any): TableColumnInterface<EventInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { deleteEventHandler, getEventHandler },
  } = useContext(EventContext);

  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Title",
      render(renderData) {
        return <span>{renderData?.title}</span>;
      },
    },
    {
      title: "Date",
      render(renderData) {
        return <span>{moment(renderData?.date).format("DD MMM YYYY")}</span>;
      },
    },
    {
      title: "Target",
      render(renderData) {
        return <span>{decodeEventTargetHandler(renderData?.target)}</span>;
      },
    },
    {
      title: "Type",
      render(renderData) {
        return (
          <span>
            {renderData?.event_type === EventTypeEnum.EVENTS
              ? "Event"
              : "Holiday"}
          </span>
        );
      },
    },
    {
      title: "Start Date",
      render(renderData) {
        return (
          <span>
            {renderData?.all_day_event ? renderData?.start_time : "-"}
          </span>
        );
      },
    },
    {
      title: "End Date",
      render(renderData) {
        return (
          <span>{renderData?.all_day_event ? renderData?.end_time : "-"}</span>
        );
      },
    },

    {
      title: "Action",
      render(renderData) {
        return (
          <MyMoreOptionButton
            options={[
              {
                name: "Edit",
                handler() {
                  navigate(PageLinks.event.edit(renderData?.id));
                },
              },
              {
                name: "Delete",
                handler() {
                  deleteEventHandler(renderData?.id, {
                    onSuccess(payload?: any): any {
                      getEventHandler(query);
                    },
                  });
                },
              },
            ]}
          />
        );
      },
    },
  ];
}

export default EventTableColumn;
