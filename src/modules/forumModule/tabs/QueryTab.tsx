import React, { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { PageLinks } from "routes";
import { FilterComponent } from "components";
import { ForumStatusEnum } from "interfaces";

import { ForumContext } from "../context";
import { ForumCard } from "../components";

function QueryTab() {
  const navigate = useNavigate();
  const {
    forums,
    isLoading,
    handlers: { getForumHandler },
  } = useContext(ForumContext);
  useEffect(() => {
    if (!forums?.length) {
      getForumHandler();
    }
  }, []);
  const onSubmitFilterHandler = (values: any) => {
    let query = {
      ...(values?.from ? { from: values?.from } : {}),
      ...(values?.to ? { to: values?.to } : {}),
      ...(values?.grade_id ? { grade_id: values?.grade_id } : {}),
      ...(values?.level_id ? { level_id: values?.level_id } : {}),
      ...(values?.status ? { status: values?.status } : {}),
    };
    getForumHandler(query);
  };
  return (
    <>
      <div className={"bg-gray-50 p-4 rounded-md"}>
        <FilterComponent
          inputFields={{
            haveGradeGroupFilter: true,
            hideSectionFilter: true,
            haveFromToDateFilter: true,

            customSelectFields: [
              {
                name: "status",
                label: "Status",
                options: [
                  {
                    label: "Open",
                    value: ForumStatusEnum.OPEN,
                  },
                  {
                    label: "Closed",
                    value: ForumStatusEnum.CLOSED,
                  },
                ],
              },
            ],
          }}
          configuration={{
            showInLineFilterButton: true,
            inputNumberColumns: 4,
            hideSubmitValuesInQuery: true,
            doSubmitOnChange: true,
            onSubmitHandler: onSubmitFilterHandler,
          }}
        />
      </div>
      <div className={"flex flex-col"}>
        {isLoading ? (
          new Array(3).fill("").map((forum, key) => {
            const isLastItem = key === 2;
            return (
              <div
                key={key}
                className={`${!isLastItem && "border-b-[1px]"}  pb-2 pt-2`}
              >
                <ForumCard isLoading={true} />
              </div>
            );
          })
        ) : forums?.length < 1 ? (
          <div className={"text-center mt-2 text-gray-500 text-[12px]"}>
            No query found
          </div>
        ) : (
          forums?.map((forum, key) => {
            const isLastItem = key === forums?.length - 1;
            return (
              <div
                key={key}
                className={`${!isLastItem && "border-b-[1px]"}  pb-2 pt-2`}
              >
                <ForumCard
                  onClickHandler={(item_id) =>
                    navigate(PageLinks.forum.details(item_id))
                  }
                  details={forum}
                />
              </div>
            );
          })
        )}
      </div>
    </>
  );
}

export default QueryTab;
