import React, { useContext, useState } from "react";
import { CommentInterface, ForumInterface, VoteTypeEnum } from "interfaces";
import { UserTableProfile } from "components";
import moment from "moment/moment";
import { EditCommentModal, VoteComponent } from "./index";
import { ForumContext } from "../context";
import { AppContext } from "context";
interface PropsInterface {
  comment?: CommentInterface;
  isLoading?: boolean;
  forumDetails: ForumInterface;
}
function CommentCard({ comment, forumDetails }: PropsInterface) {
  const [writeReply, setWriteReply] = useState(false);
  const [editComment, setEditComment] = useState(false);
  const {
    handlers: { voteHandler, deleteCommentHandler },
  } = useContext(ForumContext);
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const onVoteHandler = (type: VoteTypeEnum) => {
    voteHandler({
      vote_type: type,
      type: "comment",
      comment_id: comment?.id,
      forum_id: forumDetails?.id,
    });
  };
  const totalCommentVote = (() => {
    const totalLikes = comment?.likes?.filter(
      (e) => e?.type === VoteTypeEnum.LIKE,
    )?.length;
    const totalDislikes = comment?.likes?.filter(
      (e) => e?.type === VoteTypeEnum.DISLIKE,
    )?.length;
    return totalLikes - totalDislikes;
  })();
  const canEditComment = (() => {
    return comment?.user_id === profileDetails?.id;
  })();
  if (editComment && canEditComment) {
    return (
      <div>
        <EditCommentModal
          onCloseHandler={() => setEditComment(false)}
          type={"comment"}
          action={"edit"}
          comment_id={comment?.id}
          comments={comment?.comments}
          forum_id={forumDetails?.id}
        />
      </div>
    );
  }
  return (
    <>
      <div
        className={`flex flex-col gap-2 bg-white p-2 rounded-md
         ${canEditComment && "bg-orange-100"}`}
      >
        <div className={"flex items-start justify-between"}>
          <div className={"flex items-start gap-2"}>
            <UserTableProfile
              user_id={comment?.user_id}
              details={{
                firstName: comment?.name,
                role: "author",
              }}
              configuration={{
                size: "sm",
                show_role: true,
              }}
            />
            <div className={"text-[12px] text-gray-400"}>
              {moment(comment?.commented_on).fromNow()}
            </div>
          </div>
        </div>
        <div
          className={"text-[14px]"}
          dangerouslySetInnerHTML={{
            __html: comment?.comments,
          }}
        />
        <div className={"flex items-center justify-between gap-2"}>
          <div className={"flex items-center gap-2"}>
            <VoteComponent
              likes={comment?.likes}
              count={totalCommentVote}
              onVoteHandler={onVoteHandler}
            />

            <span
              onClick={() => setWriteReply(true)}
              className={
                "text-[14px] cursor-pointer text-blue-600 hover:underline"
              }
            >
              Write reply
            </span>
          </div>
          {canEditComment && (
            <div
              className={
                "flex items-center gap-2 text-[12px] cursor-pointer text-gray-500"
              }
            >
              <span
                className={"hover:cursor-pointer"}
                onClick={() => setEditComment(true)}
              >
                Edit
              </span>
              <span
                onClick={() =>
                  deleteCommentHandler({
                    comment_id: comment?.id,
                    forum_id: forumDetails?.id,
                    type: "comment",
                  })
                }
                className={"text-red-500 hover:cursor-pointer"}
              >
                Delete
              </span>
            </div>
          )}
        </div>
      </div>
      {writeReply && (
        <div className={"border-b-[1px] p-2 bg-white"}>
          <EditCommentModal
            onCloseHandler={() => setWriteReply(false)}
            type={"reply"}
            action={"create"}
            comment_id={comment?.id}
            forum_id={forumDetails?.id}
          />
        </div>
      )}
      <div className={"flex flex-col gap-2 px-8 rounded-md"}>
        {comment?.replies?.map((reply, key) => {
          const isLastItem = comment?.replies?.length - 1 == key;
          return (
            <ReplyComponent
              commentDetails={comment}
              forumDetails={forumDetails}
              key={key}
              reply={reply}
              isLastItem={isLastItem}
            />
          );
        })}
      </div>
    </>
  );
}
const ReplyComponent = ({
  isLastItem,
  reply,
  commentDetails,
  forumDetails,
}: {
  isLastItem: boolean;
  reply: CommentInterface;
  commentDetails: CommentInterface;
  forumDetails: ForumInterface;
}) => {
  const [editReply, setEditReply] = useState(false);
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const {
    handlers: { deleteCommentHandler },
  } = useContext(ForumContext);
  const canEditReply = (() => {
    return reply?.user_id === profileDetails?.id;
  })();
  if (editReply && canEditReply) {
    return (
      <div className={"p-2"}>
        <EditCommentModal
          onCloseHandler={() => setEditReply(false)}
          type={"reply"}
          action={"edit"}
          comment_id={commentDetails?.id}
          reply_id={reply?.id}
          comments={reply?.comments}
          forum_id={forumDetails?.id}
        />
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col gap-2 ${!isLastItem && "border-b-[1px]"} p-2`}
    >
      <div className={"flex items-start justify-between"}>
        <div className={"flex items-start gap-2"}>
          <UserTableProfile
            user_id={reply?.user_id}
            details={{
              firstName: reply?.name,
              role: "author",
            }}
            configuration={{
              size: "sm",
              show_role: true,
            }}
          />
          <div className={"text-[12px] text-gray-400"}>
            {moment(reply?.commented_on).fromNow()}
          </div>
        </div>
      </div>
      <div
        className={"text-[14px]"}
        dangerouslySetInnerHTML={{
          __html: reply?.comments,
        }}
      />
      {canEditReply && (
        <div
          className={
            "flex items-center gap-2 text-[12px] cursor-pointer text-gray-500"
          }
        >
          <span
            className={"hover:cursor-pointer"}
            onClick={() => setEditReply(true)}
          >
            Edit
          </span>
          <span
            onClick={() =>
              deleteCommentHandler({
                comment_id: commentDetails?.id,
                forum_id: forumDetails?.id,
                type: "reply",
                reply_id: reply?.id,
              })
            }
            className={"text-red-500 hover:cursor-pointer"}
          >
            Delete
          </span>
        </div>
      )}
    </div>
  );
};

export default CommentCard;
