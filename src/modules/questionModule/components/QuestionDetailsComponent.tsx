import React, { useContext } from "react";
import {
  QuestionInterface,
  QuestionTextTypeEnum,
  QuestionTypeEnum,
} from "interfaces";
import { NameValueComponent } from "components";
import { OptionContext } from "context";

function QuestionDetailsComponent({
  details,
  index,
}: {
  details: QuestionInterface;
  index: number;
}) {
  const {
    optionObjects: { questionCategoryOptionsObject },
  } = useContext(OptionContext);
  return (
    <div className={"flex items-start gap-2"}>
      <span className={"text-[14px]"}>{index}.</span>
      <div className={"w-full flex flex-col gap-1"}>
        <div className={"grid grid-cols-3 gap-5"}>
          <NameValueComponent
            nameStyle={"font-normal text-gray-500 text-[14px]"}
            valueStyle={"text-black text-[14px]"}
            alignDirection={"row"}
            name={"Question Category :"}
            value={
              questionCategoryOptionsObject[details?.question_category_id]
                ?.name || "-"
            }
          />
          <NameValueComponent
            nameStyle={"font-normal text-gray-500 text-[14px]"}
            valueStyle={"text-black text-[14px]"}
            alignDirection={"row"}
            name={"Question Type :"}
            value={
              details?.question_type_id === QuestionTypeEnum.OBJECTIVE
                ? "Objective"
                : "Subjective"
            }
          />
          <NameValueComponent
            nameStyle={"font-normal text-gray-500 text-[14px]"}
            valueStyle={"text-black text-[14px]"}
            alignDirection={"row"}
            name={"Marks :"}
            value={details?.marks || "-"}
          />
        </div>
        <div>
          {details?.type === QuestionTextTypeEnum.IMAGE ? (
            <img
              className={"w-[100px] h-[100px] object-contain"}
              src={details?.question}
              alt={"question"}
            />
          ) : (
            <span className={"text-[16px]"}>{details?.question}</span>
          )}
        </div>
        {details?.question_type_id === QuestionTypeEnum.OBJECTIVE &&
          Array.isArray(details?.answers) && (
            <div>
              {details?.answers?.map((e, key) => {
                return (
                  <div key={key} className={"flex items-start gap-2"}>
                    <span className={"text-[14px]"}>
                      {String.fromCharCode(97 + key)}.
                    </span>
                    {e?.type === QuestionTextTypeEnum.IMAGE ? (
                      <img
                        className={"w-[100px] h-[100px] object-contain"}
                        src={e?.answer}
                        alt={"question"}
                      />
                    ) : (
                      <span className={"text-[14px]"}>{e?.answer}</span>
                    )}
                  </div>
                );
              })}
            </div>
          )}
      </div>
    </div>
  );
}

export default QuestionDetailsComponent;
