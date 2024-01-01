import React, { useContext } from "react";
import {
  EventVisibilityEnum,
  NoticeInterface,
  TableColumnInterface,
} from "interfaces";
import { MyMoreOptionButton } from "components";
import { useNavigate } from "react-router-dom";
import moment from "moment";
import { PageLinks } from "routes";

import { decodeEventTargetHandler } from "../helpers";
import { NoticeContext } from "../context";

function NoticeTableColumn(query): TableColumnInterface<NoticeInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { getNoticeHandler, deleteNoticeHandler },
  } = useContext(NoticeContext);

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
      title: "Type",
      render(renderData) {
        return (
          <span>
            {renderData?.visibility === EventVisibilityEnum.OPEN
              ? "Open"
              : "Close"}
          </span>
        );
      },
    },
    {
      title: "Target",
      render(renderData) {
        return <span>{decodeEventTargetHandler(renderData?.target)}</span>;
      },
    },
    {
      title: "Date",
      render(renderData) {
        return <span>{moment(renderData?.date).format("DD MMM YYYY")}</span>;
      },
    },
    {
      title: "Added by",
      render(renderData) {
        return <span>{renderData?.added_by_name}</span>;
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
                  navigate(PageLinks.notice.edit(renderData?.id));
                },
              },
              {
                name: "Delete",
                handler() {
                  deleteNoticeHandler(renderData?.id, {
                    onSuccess(payload?: any): any {
                      getNoticeHandler(query);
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

export default NoticeTableColumn;
