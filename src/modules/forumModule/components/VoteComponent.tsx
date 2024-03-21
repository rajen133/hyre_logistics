import React, { useContext, useMemo } from "react";
import { IconTypeEnum, LikeInterface, VoteTypeEnum } from "interfaces";
import { getIconHelper } from "utils";
import { AppContext } from "context";

interface PropsInterface {
  count: number;
  likes?: LikeInterface[];
  onVoteHandler(type: VoteTypeEnum): any;
}
function VoteComponent({ count, likes, onVoteHandler }: PropsInterface) {
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const LikeIcon = getIconHelper(IconTypeEnum.LIKE);
  const LikeFillIcon = getIconHelper(IconTypeEnum.LIKE_FILL);
  const DisLikeIcon = getIconHelper(IconTypeEnum.DISLIKE);
  const DisLikeFillIcon = getIconHelper(IconTypeEnum.DISLIKE_FILL);
  const isReacted = likes?.find(
    (e) => e?.user_id === (profileDetails?.entity_id || profileDetails?.id),
  );

  const isDisliked = isReacted?.type === VoteTypeEnum.DISLIKE;
  const isLiked = isReacted?.type === VoteTypeEnum.LIKE;

  return (
    <div
      className={`${
        !isReacted
          ? "bg-gray-100 "
          : isDisliked
            ? "bg-red-500"
            : isLiked
              ? "bg-blue-500"
              : "bg-gray-100"
      } flex items-center gap-2 text-[14px]  rounded-full`}
    >
      <div
        className={`cursor-pointer rounded-full p-2 hover:bg-blue-800 hover:text-white`}
        onClick={() =>
          onVoteHandler(isLiked ? VoteTypeEnum.UNLIKE : VoteTypeEnum.LIKE)
        }
      >
        {isLiked ? (
          <LikeFillIcon className={"text-[16px] text-white"} />
        ) : (
          <LikeIcon
            className={`text-[16px] ${isDisliked ? "text-white" : ""}`}
          />
        )}
      </div>
      <div
        className={`${
          (isLiked || isDisliked) && "text-white"
        } font-displaySemiBold min-w-[12px] text-center`}
      >
        {count || 0}
      </div>
      <div
        className={`cursor-pointer rounded-full p-2 
         hover:bg-red-800 hover:text-white
        `}
        onClick={() =>
          onVoteHandler(isDisliked ? VoteTypeEnum.UNLIKE : VoteTypeEnum.DISLIKE)
        }
      >
        {isDisliked ? (
          <DisLikeFillIcon className={"text-[16px] text-white"} />
        ) : (
          <DisLikeIcon
            className={`text-[16px] ${isLiked ? "text-white" : ""}`}
          />
        )}
      </div>
    </div>
  );
}

export default VoteComponent;
