import React, { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { PageLinks } from "routes";

import { ForumContext } from "../context";
import { ForumCard } from "../components";

function MyQueryTab() {
  const navigate = useNavigate();
  const {
    myForums,
    isMyForumLoading,
    handlers: { getMyForumHandler },
  } = useContext(ForumContext);
  useEffect(() => {
    if (!myForums?.length) {
      getMyForumHandler();
    }
  }, []);
  return (
    <div className={"flex flex-col"}>
      {isMyForumLoading ? (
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
      ) : myForums?.length < 1 ? (
        <div className={"text-center mt-2 text-gray-500 text-[12px]"}>
          No query found
        </div>
      ) : (
        myForums?.map((forum, key) => {
          const isLastItem = key === myForums?.length - 1;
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
  );
}

export default MyQueryTab;
