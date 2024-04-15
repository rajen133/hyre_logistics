import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";

import { TableColumnInterface, BookInterface } from "interfaces";
import { MyMoreOptionButton } from "components";
import { OptionContext } from "context";
import { PageLinks } from "routes";

import { BookDataContext } from "../context";

function BookColumns(query): TableColumnInterface<BookInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(BookDataContext);
  const {
    optionObjects: { gradeOptionsObject, rackOptionsObject, roomOptionsObject },
  } = useContext(OptionContext);
  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Name",
      render(renderData) {
        return <span>{renderData?.name}</span>;
      },
    },
    {
      title: "Room",
      render(renderData) {
        return (
          <span>{roomOptionsObject?.[renderData?.room_id]?.name || "-"}</span>
        );
      },
    },
    {
      title: "Rack",
      render(renderData) {
        return (
          <span>{rackOptionsObject?.[renderData?.rack_id]?.name || "-"}</span>
        );
      },
    },
    {
      title: "Grade",
      render(renderData) {
        return (
          <span>{gradeOptionsObject[renderData?.grade_id]?.name || ""}</span>
        );
      },
    },
    {
      title: "ISBN",
      render(renderData) {
        return <span>{renderData?.isbn_no || "-"}</span>;
      },
    },
    {
      title: "Author",
      render(renderData) {
        return <span>{renderData?.author || "-"}</span>;
      },
    },
    {
      title: "Published Year",
      render(renderData) {
        return <span>{renderData?.published_year || "-"}</span>;
      },
    },
    {
      title: "Edition",
      render(renderData) {
        return <span>{renderData?.edition || "-"}</span>;
      },
    },
    {
      title: "Quantity",
      render(renderData) {
        return <span>{renderData?.quantity || 0}</span>;
      },
    },
    {
      title: "Action",
      render(renderData) {
        return (
          <MyMoreOptionButton
            options={[
              {
                name: "View Profile",
                handler() {
                  navigate(PageLinks.book.details(renderData?.group));
                },
              },
              {
                name: "Add Quantity",
                handler() {
                  navigate(PageLinks.book.quantity(renderData?.id));
                },
              },
              {
                name: "Edit",
                handler() {
                  navigate(PageLinks.book.edit(renderData?.id));
                },
              },
              {
                name: "Delete",
                handler() {
                  deleteHandler(renderData?.id, {
                    onSuccess(): any {
                      getListsHandler(query);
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

export default BookColumns;
