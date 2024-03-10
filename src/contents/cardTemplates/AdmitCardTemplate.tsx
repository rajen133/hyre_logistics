import React, { useContext } from "react";
import { AdmitCardInterface } from "./interfaces";
import { AppContext } from "context";

function AdmitCardTemplate(props: AdmitCardInterface) {
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const schoolName = profileDetails?.tenant?.name;
  const schoolIcon = profileDetails?.tenant.logo;
  const schoolLocation = profileDetails?.tenant.address;
  const NameValues = {
    Name: (
      <b className={"font-displayBold text-[12px]"}>
        {props?.student_name || "-"}
      </b>
    ),
    ...(props?.stream ? { Stream: props?.stream } : {}),
    Stream: props?.stream,
    Class: `${props?.grade || ""} ${props?.section || ""}`,
    "Sym. No": props?.symbol_no || "",
  };
  return (
    <div
      style={{
        width: "85.60mm",
      }}
      className={
        "flex flex-col gap-2 shadow-md  overflow-hidden border-black rounded-md p-2"
      }
    >
      <div
        className={"flex items-center justify-start gap-2 border-b-[1px] py-1 "}
      >
        <div className={""}>
          <img
            alt={"logo"}
            src={schoolIcon}
            className={"w-full h-[30px] overflow-hidden object-contain"}
          />
        </div>
        <div className={"flex flex-col items-start col-span-2 "}>
          <b className={"text-black text-[10px] text-left font-displayBold "}>
            {schoolName}
          </b>
          <span className={"text-[8px]"}>{schoolLocation}</span>
        </div>
      </div>

      <div className={"flex items-center flex-col gap-2"}>
        {props?.exam_name && (
          <div className={" underline text-[12px]"}>
            {props?.exam_name || "-"}
          </div>
        )}
        <div className={"bg-gray-200 text-[12px] text-center px-4 rounded-sm"}>
          Exam Entrance Card
        </div>
      </div>

      <div>
        {Object.keys(NameValues).map((e, key) => {
          return (
            <div className={"grid grid-cols-5 items-center text-[12px]"}>
              <span className={"col-span-1"}>{e}</span>
              <span className={"col-span-4"}>: {NameValues[e] || "-"}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AdmitCardTemplate;
