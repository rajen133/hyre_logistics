import React, { useContext } from "react";
import { DashboardContext } from "context";
import moment from "moment";

function NoticeBoardComponent() {
  const { notices } = useContext(DashboardContext);
  return (
    <div className={"flex flex-col gap-3 bg-white  rounded-md h-full  p-5"}>
      <div className={"font-displaySemiBold text-[18px]"}>Notice Board</div>
      <div className={"flex flex-col h-[420px] overflow-y-scroll"}>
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
          return (
            <div
              key={key}
              className={
                " flex items-center gap-2 cursor-pointer p-2 border-b-[1px] hover:bg-gray-50"
              }
            >
              <div
                className={
                  " flex items-center justify-center text-[12px] font-bold bg-gray-50 text-black rounded-full w-[30px] h-[30px]"
                }
              >
                {e?.created_by?.charAt(0)}
              </div>
              <div className={"flex flex-col"}>
                <span className={"text-[14px] "}>{e?.name}</span>
                <span className={"text-[12px] text-gray-500"}>
                  {moment(e?.date).format("DD MMM YYYY ")}
                </span>
                {/*<span className={"text-[12px] text-gray-800"}>*/}
                {/*  By- {e?.created_by}*/}
                {/*</span>*/}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default NoticeBoardComponent;
