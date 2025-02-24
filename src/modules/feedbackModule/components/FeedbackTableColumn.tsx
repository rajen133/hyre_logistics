import React, { useContext } from "react";
import {
  BusinessPermissionEnum,
  FeedbackSuggestionInterface,
  RoleTypeEnum,
  StatusColorEnum,
  TableColumnInterface,
} from "interfaces";
import { MyMoreOptionButton } from "components";
import { PageLinks } from "routes";
import { useNavigate } from "react-router-dom";
import { useAuthorizationHook } from "hooks";
import { FeedbackSuggestionContext } from "context";
import { capitalizeAfterSpace } from "utils";

function FeedbackTableColumn(): TableColumnInterface<FeedbackSuggestionInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { getListsHandler, deleteHandler },
  } = useContext(FeedbackSuggestionContext);
  const { checkRoleType } = useAuthorizationHook();
  const isStudent = checkRoleType([RoleTypeEnum.STUDENT]);

  return [
    {
      title: "S.N.",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Title",
      render(renderData) {
        return <span>{renderData?.suggestion?.title}</span>;
      },
    },
    {
      title: "Status",
      render(renderData) {
        return (
          <div className={"flex items-start"}>
            <div
              style={{
                backgroundColor: StatusColorEnum.YELLOW,
              }}
              className={
                "text-white text-center p-1 px-3  text-[12px] rounded-full"
              }
            >
              {capitalizeAfterSpace(renderData?.status)}
            </div>
          </div>
        );
      },
    },
    {
      title: "Anonymity",
      render(renderData) {
        return <span>{renderData?.maintain_anonymity ? "Yes" : "No"}</span>;
      },
    },
    {
      title: "Confidential",
      render(renderData) {
        return <span>{renderData?.listable_to_receiver ? "Yes" : "No"}</span>;
      },
    },
    {
      title: "Visible to Admin",
      render(renderData) {
        return <span>{renderData?.listable_to_admin ? "Yes" : "No"}</span>;
      },
    },

    isStudent && {
      title: "Action",
      render(renderData) {
        return (
          <MyMoreOptionButton
            options={[
              isStudent && {
                name: "Edit",
                handler() {
                  navigate(PageLinks.feedbackSuggestion.edit(renderData?.id));
                },
              },
              isStudent && {
                name: "Delete",
                handler() {
                  deleteHandler(renderData?.id, {
                    onSuccess(payload?: any): any {
                      getListsHandler();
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

export default FeedbackTableColumn;
