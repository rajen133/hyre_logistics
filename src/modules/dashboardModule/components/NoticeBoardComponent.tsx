import React, { useContext, useState } from "react";
import { AppContext, DashboardContext } from "context";
import { NoticeInterface } from "interfaces";
import { BoxModal } from "components";
import { capitalizeAfterSpace } from "utils";

function NoticeBoardComponent() {
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const { notices } = useContext(DashboardContext);
  return (
    <div className={"flex flex-col gap-3 bg-white  rounded-md h-full  p-5"}>
      <div className={"font-displaySemiBold text-[18px]"}>Notice Board</div>
      <div className={"flex flex-col h-[390px] overflow-y-scroll"}>
        {notices?.length < 1 && (
          <div
            className={
              "bg-blue-50 text-center text-blue-500 text-[14px] rounded-md py-2"
            }
          >
            No Notices
          </div>
        )}
        {notices?.map((e, key) => {
          const isRead = e?.seen_by?.some((e) => e === profileDetails?.id);
          const isTop = key === 0;
          const isBottom = notices?.length === key + 1;
          return (
            <NoticeCard
              key={key}
              isBottom={isBottom}
              isTop={isTop}
              notice={e}
              isRead={isRead}
            />
          );
        })}
      </div>
    </div>
  );
}

function NoticeCard({
  isTop,
  isBottom,
  isRead,
  notice,
}: {
  isTop: boolean;
  isRead: boolean;
  isBottom: boolean;
  notice: NoticeInterface;
}) {
  const [isModalOpen, setModalOpen] = useState(false);
  const {
    handlers: { noticeSeenHandler },
  } = useContext(DashboardContext);

  const onClickHandler = () => {
    if (!isRead) {
      noticeSeenHandler(notice?.id);
    }
    setModalOpen((e) => !e);
  };
  return (
    <>
      <div
        onClick={onClickHandler}
        className={` flex items-center gap-2 ${isTop && "rounded-t-md"} ${
          isBottom && "rounded-b-md"
        } cursor-pointer p-2 border-b-[1px] ${
          isRead ? " hover:bg-gray-50" : "bg-blue-100"
        }`}
      >
        <div
          className={
            " flex items-center justify-center text-[12px] font-bold bg-gray-50 text-black rounded-full w-[30px] h-[30px]"
          }
        >
          {notice?.thumbnail !== null ? (
            <img src={notice?.thumbnail} />
          ) : (
            notice?.added_by_name?.charAt(0) || "N"
          )}
        </div>
        <div className={"flex flex-col"}>
          <span className={"text-[14px] "}>{notice?.title}</span>
          <span className={"text-[12px] text-gray-500"}>
            {notice?.date}
            {notice?.added_by_name && ","} {notice?.added_by_name}
          </span>
          <span className={"text-[12px] text-gray-400"}>
            {notice?.description?.length > 35
              ? notice?.description.substring(0, 35) + " ..."
              : notice?.description}
          </span>
        </div>
      </div>
      {isModalOpen && (
        <BoxModal
          title={capitalizeAfterSpace(notice?.title)}
          closeHandler={onClickHandler}
        >
          <div className={"flex flex-col gap-2"}>
            <div
              className={
                "flex items-center text-gray-500 gap-2 divide-gray-200 divide-x-2 text-[12px]"
              }
            >
              <span>{notice?.date}</span>
              <span className={"px-2"}>{notice?.added_by_name || ""}</span>
            </div>
            {notice?.thumbnail && (
              <img
                className={
                  "w-full h-[100px] object-contain bg-gray-50 rounded-sm"
                }
                src={notice?.thumbnail}
                alt={"notice_thumbnail"}
              />
            )}
            <p className={"text-justify w-[500px] text-[16px] text-black"}>
              {notice?.description}
            </p>
          </div>
        </BoxModal>
      )}
    </>
  );
}
export default NoticeBoardComponent;
