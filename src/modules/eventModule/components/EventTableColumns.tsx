import React, { useContext } from "react";

import { useNavigate } from "react-router-dom";
import moment from "moment";

import {
  EventInterface,
  EventTypeEnum,
  BusinessPermissionEnum,
  TableColumnInterface,
} from "interfaces";
import { MyMoreOptionButton } from "components";
import { PageLinks } from "routes";

import { EventContext } from "../context";
import { decodeTargetNameHandler } from "utils";
import { useAuthorizationHook } from "hooks";

function EventTableColumn(query: any): TableColumnInterface<EventInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { deleteEventHandler, getEventHandler },
  } = useContext(EventContext);
  const { checkHaveAccess } = useAuthorizationHook();
  const canDelete = checkHaveAccess(BusinessPermissionEnum.EVENT_DELETE);
  const canEdit = checkHaveAccess(BusinessPermissionEnum.EVENT_UPDATE);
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
        return <span>{decodeTargetNameHandler(renderData?.target)}</span>;
      },
    },
    {
      title: "Type",
      render(renderData) {
        return (
          <span>
            {renderData?.event_type_id === EventTypeEnum.EVENTS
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
              canEdit && {
                name: "Edit",
                handler() {
                  navigate(PageLinks.event.edit(renderData?.id));
                },
              },
              canDelete && {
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
