import React from "react";

import moment from "moment";
import Skeleton from "react-loading-skeleton";

import { getIconHelper } from "utils";
import { UserTableProfile } from "components";
import { ForumInterface, ForumStatusEnum, IconTypeEnum } from "interfaces";

interface PropsInterface {
  details?: ForumInterface;
  isLoading?: boolean;
  onClickHandler?(item_id: string): any;
}
function ForumCard({ isLoading, onClickHandler, details }: PropsInterface) {
  const LikeIcon = getIconHelper(IconTypeEnum.LIKE);
  const DisLikeIcon = getIconHelper(IconTypeEnum.DISLIKE);
  const MessageIcon = getIconHelper(IconTypeEnum.MESSAGE);
  if (isLoading) {
    return (
      <div className={"min-h-[90px] flex flex-col gap-1"}>
        <div className={"flex items-center gap-3"}>
          <Skeleton
            width={"30px"}
            height={"30px"}
            style={{
              borderRadius: "100px",
            }}
          />
          <Skeleton
            width={"150px"}
            style={{
              borderRadius: "0px",
            }}
          />
        </div>
        <Skeleton
          style={{
            height: "100px",
          }}
        />
      </div>
    );
  }
  return (
    <div
      onClick={() =>
        typeof onClickHandler === "function" && onClickHandler(details?.id)
      }
      className={`flex flex-col gap-2 bg-white p-2 cursor-pointer hover:bg-[#eaedef] rounded-xl`}
    >
      <div className={"flex items-start justify-between"}>
        <div className={"flex items-start gap-2"}>
          <UserTableProfile
            user_id={details?.added?.id}
            details={{
              firstName: details?.added?.name,
              role: details?.added?.type,
            }}
            configuration={{
              size: "sm",
              show_role: true,
            }}
          />
          <div className={"text-[12px] text-gray-500"}>
            {moment(details?.created_at).fromNow()}
          </div>
        </div>
        {details?.status === ForumStatusEnum.CLOSED && (
          <div
            className={
              "rounded-full bg-purple-500 text-white px-3 py-1 text-[12px]"
            }
          >
            Closed
          </div>
        )}
      </div>

      <div className={"flex flex-col"}>
        <span className={"font-displaySemiBold text-[16px]"}>
          {details?.title}
        </span>
        <div
          className={"text-[14px]"}
          dangerouslySetInnerHTML={{
            __html:
              details?.description?.slice(0, 255) +
              `.... <b class="text-[14px]">Read more</b>`,
          }}
        />
        <div className={"flex items-center gap-2 text-[12px] text-blue-500"}>
          {details?.tags?.map((e, key) => <span key={key}>#{e}</span>)}
        </div>
      </div>
      <div className={"flex items-center gap-2"}>
        <div
          className={
            "bg-gray-100 flex items-center gap-1 text-[14px]  rounded-full px-2 py-1"
          }
        >
          <LikeIcon className={"text-[14px]"} />
          <div className={"text-center min-w-[14px] font-displaySemiBold"}>
            {details?.total_likes - details?.total_dis_likes}
          </div>
          <DisLikeIcon className={"text-[14px]"} />
        </div>
        <div
          className={
            "bg-gray-100 flex items-center gap-2 text-[14px]  rounded-full px-2 py-1"
          }
        >
          <MessageIcon className={"text-[14px]"} />
          <div className={"font-displaySemiBold text-left min-w-[14px]"}>
            {details?.total_comments}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ForumCard;
