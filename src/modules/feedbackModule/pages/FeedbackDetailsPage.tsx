import React, { useContext, useEffect } from "react";

import { useNavigate, useParams } from "react-router-dom";

import { FeedbackSuggestionContext, OptionContext } from "context";
import { BoxModal, UserTableProfile } from "components";
import {
  FeedbackSuggestionTypeEnum,
  IconTypeEnum,
  ParamsStringEnum,
  StatusColorEnum,
} from "interfaces";
import { PageLinks } from "routes";
import { capitalizeAfterSpace, getIconHelper } from "utils";

function FeedbackDetailsPage() {
  const params = useParams<ParamsStringEnum>();
  const editID = params?.id;

  const {
    details,
    isDetailsLoading,
    handlers: { getDetailsHandler },
  } = useContext(FeedbackSuggestionContext);
  const navigate = useNavigate();
  const {
    optionObjects: { usersEntityIdOptionsObject, subjectOptionsObject },
  } = useContext(OptionContext);

  useEffect(() => {
    if (editID) {
      getDetailsHandler(editID);
    }
  }, [editID]);
  const FeedbackIcon = getIconHelper(IconTypeEnum.FEEDBACK_SUGGESTIONS);
  const UserIcon = getIconHelper(IconTypeEnum.USER);
  const EyeIcon = getIconHelper(IconTypeEnum.EYE);

  const SecureIcon = getIconHelper(IconTypeEnum.SECURE);
  const Details = {
    Status: (
      <div
        style={{ backgroundColor: StatusColorEnum.YELLOW }}
        className={"p-1 px-2 text-[12px] rounded-full  text-white"}
      >
        {capitalizeAfterSpace(details?.status)}
      </div>
    ),
    ...(details?.maintain_anonymity
      ? {}
      : {
          Reporter: (
            <UserTableProfile
              configuration={{
                showBgColor: true,
              }}
              details={{
                firstName:
                  usersEntityIdOptionsObject?.[details?.from_user_id]?.name,
                role: usersEntityIdOptionsObject?.[details?.from_user_id]?.type,
              }}
            />
          ),
        }),
    ...(details?.type === FeedbackSuggestionTypeEnum.ACADEMIC_FEEDBACK
      ? {
          "Reported Teacher": (
            <div>
              <UserTableProfile
                configuration={{
                  showBgColor: true,
                }}
                details={{
                  firstName:
                    usersEntityIdOptionsObject?.[details?.suggestion?.staff_id]
                      ?.name,
                  role: usersEntityIdOptionsObject?.[
                    details?.suggestion?.staff_id
                  ]?.type,
                }}
              />
            </div>
          ),
          "Subjects / Activities": (
            <div className={"flex items-center gap-2"}>
              {details?.suggestion?.subject_id?.map((e, key) => {
                return (
                  <span
                    className={
                      "p-1 px-2 text-[14px] rounded-sm bg-gray-100 text-gray-600"
                    }
                    key={key}
                  >
                    {subjectOptionsObject?.[e]?.name}
                  </span>
                );
              })}
              {details?.suggestion?.activity?.map((e, key) => {
                return <span key={key}>{e}</span>;
              })}
            </div>
          ),
        }
      : {}),

    Tags: (
      <div className={"flex items-center gap-2 flex-wrap"}>
        <div
          className={
            "flex items-center gap-2 p-1 px-2 text-[14px] bg-orange-100 text-orange-800 rounded-sm"
          }
        >
          <FeedbackIcon />
          {capitalizeAfterSpace(details?.type)}
        </div>
        {details?.listable_to_admin == 1 && (
          <div
            className={
              "flex items-center gap-2 p-1 px-2 text-[14px] bg-pink-100 text-pink-800 rounded-sm"
            }
          >
            <EyeIcon />
            Visible to Admin
          </div>
        )}
        {details?.maintain_anonymity == 1 && (
          <div
            className={
              "flex items-center gap-2 p-1 px-2 text-[14px] bg-purple-100 text-purple-800 rounded-sm"
            }
          >
            <UserIcon />
            <span>Anonymity</span>
          </div>
        )}
        {details?.listable_to_receiver == 1 && (
          <div
            className={
              "flex items-center gap-2 p-1 px-2 text-[14px] bg-gray-100 text-gray-800 rounded-sm"
            }
          >
            <SecureIcon />
            <span>Confidential</span>
          </div>
        )}
      </div>
    ),
  };
  return (
    <BoxModal
      closeHandler={() => {
        navigate(PageLinks.feedbackSuggestion.list);
      }}
      title={
        isDetailsLoading ? "Feedback & Suggestions" : details?.suggestion?.title
      }
    >
      {isDetailsLoading ? (
        <div>Loading...</div>
      ) : (
        <div className={"flex flex-col gap-4 text-[14px]"}>
          {Object.keys(Details)?.map((key) => {
            return (
              <div
                className={"grid items-center grid-cols-[200px_1fr] "}
                key={key}
              >
                <span className={"text-gray-500"}>{key}</span>
                <div className={"flex items-start text-black"}>
                  {Details[key]}
                </div>
              </div>
            );
          })}
          <div className={"flex flex-col gap-2 "}>
            <span className={"text-gray-500"}>Description</span>
            <p className={"border  text-left p-2 rounded-md"}>
              {details?.suggestion?.description}
            </p>
          </div>
        </div>
      )}
    </BoxModal>
  );
}

export default FeedbackDetailsPage;
