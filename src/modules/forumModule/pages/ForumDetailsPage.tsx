import React, { useContext, useEffect } from "react";

import { PageLinks } from "routes";
import { useParams } from "react-router-dom";

import { AppContext } from "context";
import { PageTemplate } from "templates";
import { ParamsStringEnum } from "interfaces";

import { ForumContext } from "../context";
import { CommentCard, EditCommentModal, ForumDetailsCard } from "../components";

function ForumDetailsPage() {
  const params = useParams<ParamsStringEnum>();
  const itemId = params?.id;
  const {
    isDetailsLoading,
    details,
    handlers: { getDetailsHandler },
  } = useContext(ForumContext);
  const {
    state: { profileDetails },
  } = useContext(AppContext);

  useEffect(() => {
    if (itemId) {
      getDetailsHandler(itemId);
    }
  }, [itemId]);
  const haveCommented = details?.comments?.find(
    (e) => e?.user_id === (profileDetails?.entity_id || profileDetails?.id),
  );

  return (
    <PageTemplate
      haveBackPath={{
        path: PageLinks.forum.list,
        name: "Back",
      }}
      breadcrumb={[
        {
          name: "Forum",
        },
        {
          name: "Details",
        },
      ]}
      transparentBg
      title={details?.title || "Question"}
    >
      <div className={"flex flex-col gap-5"}>
        <ForumDetailsCard isLoading={isDetailsLoading} details={details} />
        {!isDetailsLoading && (
          <div className={"flex flex-col gap-2"}>
            <div className={"flex justify-between items-start"}>
              <span className={"font-displaySemiBold text-[20px]"}>
                Answers ({details?.comments?.length || 0})
              </span>
            </div>

            <div className={"flex flex-col "}>
              {details?.comments?.map((comment, key) => {
                const isLastItem = details?.comments?.length - 1 === key;
                return (
                  <div
                    key={key}
                    className={`${
                      !isLastItem && " border-b-[1px]"
                    } bg-white p-2`}
                  >
                    <CommentCard forumDetails={details} comment={comment} />
                  </div>
                );
              })}
            </div>
            {!haveCommented && !isDetailsLoading && details && (
              <div className={"bg-white p-4 rounded-md"}>
                <EditCommentModal
                  type={"comment"}
                  action={"create"}
                  forum_id={details?.id}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </PageTemplate>
  );
}

export default ForumDetailsPage;
