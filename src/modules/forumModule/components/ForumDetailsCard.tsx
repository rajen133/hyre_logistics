import React, { useContext } from "react";
import { ForumInterface, ForumStatusEnum, VoteTypeEnum } from "interfaces";
import moment from "moment";
import { UserTableProfile, MyMoreOptionButton } from "components";
import { VoteComponent } from "./index";
import { ForumContext } from "../context";
import { AppContext } from "context";
import { useConfirmHook } from "hooks";
import { useNavigate } from "react-router-dom";
import { PageLinks } from "routes";
import Skeleton from "react-loading-skeleton";

interface PropsInterface {
  details?: ForumInterface;
  isLoading?: boolean;
}
function ForumDetailsCard({ details, isLoading }: PropsInterface) {
  const navigate = useNavigate();
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const {
    handlers: { voteHandler, editForumHandler, deleteForumHandler },
  } = useContext(ForumContext);
  const { confirm } = useConfirmHook();
  const onVoteHandler = (type: VoteTypeEnum) => {
    voteHandler({
      forum_id: details?.id,
      vote_type: type,
      type: "forum",
    });
  };
  const canEdit = (() => {
    return (
      details?.added?.id === (profileDetails?.entity_id || profileDetails?.id)
    );
  })();
  if (isLoading) {
    return (
      <div>
        <Skeleton width={500} />
        <Skeleton height={200} />
      </div>
    );
  }
  return (
    <div className={"flex flex-col gap-2 bg-white p-5 rounded-md"}>
      <div className={"flex items-start justify-between border-b-[1px]"}>
        <div className={"flex flex-1 flex-col gap-1  pb-2"}>
          <span className={"font-displaySemiBold text-[20px]"}>
            {details?.title}
          </span>
          <div
            className={
              "flex items-start gap-5 text-gray-500 text-[12px] items-center]"
            }
          >
            {details?.created_at && (
              <span>
                Asked{" "}
                <span className={"text-black"}>
                  {moment(details?.created_at).fromNow()}
                </span>
              </span>
            )}
            {details?.updated_at && (
              <span>
                Modified{" "}
                <span className={"text-black"}>
                  {moment(details?.updated_at).fromNow()}
                </span>
              </span>
            )}
          </div>
        </div>
        <div className={"flex items-center gap-2"}>
          {details?.status === ForumStatusEnum.CLOSED && (
            <div
              className={
                "rounded-full bg-purple-500 text-white px-3 py-1 text-[12px]"
              }
            >
              Closed
            </div>
          )}
          {details?.added?.name && (
            <div className={"flex flex-col gap-1 rounded-md text-[10px]"}>
              <UserTableProfile
                details={{
                  firstName: details?.added?.name,
                  role: details?.added?.type,
                }}
                configuration={{
                  size: "sm",
                  show_role: true,
                }}
              />
            </div>
          )}
        </div>
      </div>

      <div className={"flex flex-col gap-2 p-2 "}>
        <div
          className={"text-[14px]"}
          dangerouslySetInnerHTML={{
            __html: details?.description,
          }}
        />

        <div className={"flex items-center gap-2 text-[12px] text-blue-500"}>
          {details?.tags?.map((e, key) => <span key={key}>#{e}</span>)}
        </div>
        <div className={"flex items-start justify-between"}>
          {details && (
            <VoteComponent
              count={details?.total_likes - details?.total_dis_likes}
              likes={details?.likes}
              onVoteHandler={onVoteHandler}
            />
          )}
          {canEdit && (
            <MyMoreOptionButton
              options={[
                {
                  name: "Edit",
                  handler: async () => {
                    navigate(PageLinks.forum.edit(details?.id));
                  },
                },
                details?.status === ForumStatusEnum.OPEN && {
                  name: "Close this question",
                  handler: async () => {
                    const isConfirm = await confirm("Are you sure?");
                    if (!isConfirm) return;
                    editForumHandler({
                      id: details?.id,
                      status: ForumStatusEnum.CLOSED,
                    });
                  },
                },
                {
                  name: "Delete this question",
                  color: "red",
                  handler() {
                    deleteForumHandler(details?.id, {
                      onSuccess(payload) {
                        navigate(PageLinks.forum.list);
                      },
                    });
                  },
                },
              ]}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default ForumDetailsCard;
