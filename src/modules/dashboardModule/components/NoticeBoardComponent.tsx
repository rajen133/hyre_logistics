import React, { useContext } from "react";
import { AppContext, DashboardContext } from "context";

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
            <div
              key={key}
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
                {e?.thumbnail !== null ? (
                  <img src={e.thumbnail} />
                ) : (
                  e?.added_by_name?.charAt(0)
                )}
              </div>
              <div className={"flex flex-col"}>
                <span className={"text-[14px] "}>{e?.title}</span>
                <span className={"text-[12px] text-gray-500"}>
                  {e?.date}, {e?.added_by_name}
                </span>
                <span className={"text-[12px] text-gray-400"}>
                  {e?.description?.length > 35
                    ? e?.description.substring(0, 35) + " ..."
                    : e?.description}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default NoticeBoardComponent;
