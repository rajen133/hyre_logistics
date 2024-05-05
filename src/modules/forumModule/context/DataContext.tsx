import React, { createContext, useContext, useState } from "react";

import { Outlet } from "react-router-dom";

import { Api } from "services";
import { apiUrl } from "utils";
import { useConfirmHook } from "hooks";
import { AppContext } from "context";
import {
  AssignmentInterface,
  ForumInterface,
  ForumStatusEnum,
  HandlerCallbackInterface,
  VoteTypeEnum,
} from "interfaces";

import {
  CommentPayloadInterface,
  DeleteCommentPayloadInterface,
  ForumDataContextInterface,
  VotePayloadInterface,
} from "./interface";
import { string } from "yup";

export const ForumContext = createContext<ForumDataContextInterface>({
  isLoading: false,
  isMyForumLoading: false,
  isDetailsLoading: false,
  details: undefined,
  forums: [],
  myForums: [],
  handlers: {
    getMyForumHandler(query?: any): any {},
    getDetailsHandler: function (item_id: string) {},
    getForumHandler: function (query: any) {},
    deleteForumHandler: function (
      item_id: string,
      callbackHandler: HandlerCallbackInterface,
    ) {},
    editForumHandler: function (
      payload: any,
      callbackHandler: HandlerCallbackInterface,
    ) {},

    voteHandler: function (
      payload,
      callbackHandler: HandlerCallbackInterface,
    ) {},
    commentHandler: function (
      payload,
      callbackHandler: HandlerCallbackInterface,
    ) {},
    deleteCommentHandler(payload, callbackHandler): any {},
    getAssignmentDetailsHandler(id) {
      return undefined;
    },
  },
});

const DataContextProvider = () => {
  const { postApi, getApi, deleteApi, putApi } = Api();
  const { confirm } = useConfirmHook();
  const {
    state: { profileDetails },
    handlers: {
      setSuccessState,
      setErrorState,
      setLoadingState,
      setPageErrorHandler,
    },
  } = useContext(AppContext);
  const [isLoading, setLoading] = useState(false);
  const [isMyForumLoading, setMyForumLoading] = useState(false);
  const [isDetailsLoading, setDetailsLoading] = useState(false);

  const [forums, setForum] = useState<ForumInterface[]>([]);
  const [myForums, setMyForum] = useState<ForumInterface[]>([]);
  const [details, setDetails] = useState<ForumInterface>(undefined);

  const dataHandlers = {
    getForumHandler: async function (query: any) {
      try {
        setLoading(true);
        let res = await getApi(apiUrl.forum.get_lists, query);
        setForum(res?.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoading(false);
      }
    },
    getMyForumHandler: async function (query: any) {
      try {
        setMyForumLoading(true);
        let res = await getApi(apiUrl.forum.get_lists, {
          added_by: profileDetails?.id,
        });
        setMyForum(res?.data);
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setMyForumLoading(false);
      }
    },
    getDetailsHandler: async function (item_id: string) {
      try {
        setDetailsLoading(true);
        let details = forums?.find((e) => e?.id === item_id);
        if (details) {
          setDetails(details);
        } else {
          setDetails(null);
        }
        let res = await getApi(apiUrl.forum.get_details(item_id));
        setDetails(res?.data);
      } catch (err) {
        setPageErrorHandler(true, "Page details not found");
      } finally {
        setDetailsLoading(false);
      }
    },
    getAssignmentDetailsHandler: async function (item_id: string) {
      try {
        let res = await getApi(apiUrl.assignment.get_details(item_id));
        return res?.data;
      } catch (err) {
        return undefined;
      }
    },
    editForumHandler: async function (
      payload: any,
      callbackHandler: HandlerCallbackInterface,
    ) {
      try {
        setLoadingState(true);
        const isEdit = payload?.id;
        let res: any, message: string;
        if (isEdit) {
          if (
            payload?.status === ForumStatusEnum.CLOSED &&
            details?.id === isEdit
          ) {
            let tempDetails = { ...details };
            tempDetails.status = payload?.status;
            setDetails(tempDetails);
          }
          let tempForums = [...forums];
          let tempMyForums = [...myForums];
          let forumFindIndex = tempForums?.findIndex((e) => e?.id === isEdit);
          let myForumFindIndex = tempMyForums?.findIndex(
            (e) => e?.id === isEdit,
          );
          if (forumFindIndex > -1) {
            tempForums[forumFindIndex].title = payload?.title;
            tempForums[forumFindIndex].description = payload?.description;
            tempForums[forumFindIndex].tags = payload?.tags;
            tempForums[forumFindIndex].tagged = payload?.tagged;
            setForum(tempForums);
          }
          if (myForumFindIndex > -1) {
            tempMyForums[myForumFindIndex].title = payload?.title;
            tempMyForums[myForumFindIndex].description = payload?.description;
            tempMyForums[myForumFindIndex].tags = payload?.tags;
            tempMyForums[myForumFindIndex].tagged = payload?.tagged;
            setMyForum(tempMyForums);
          }
          res = await putApi(apiUrl.forum.put_edit(isEdit), payload);
        } else {
          res = await postApi(apiUrl.forum.post_add, payload);
          setMyForum([res?.data, ...myForums]);
        }
        if (typeof callbackHandler?.onSuccess === "function") {
          await callbackHandler.onSuccess(res?.data);
        }
        setSuccessState(true, message);
      } catch (err) {
        if (err?.message?.code && err?.message?.code?.length > 0) {
          const message = err?.message?.code[0];
          setErrorState(true, message);
        } else {
          setErrorState(true, err?.message);
        }
        if (typeof callbackHandler.onError === "function") {
          await callbackHandler.onError(err);
        }
      } finally {
        setLoadingState(false);
      }
    },
    deleteForumHandler: async function (
      item_id: string,
      callbackHandler: HandlerCallbackInterface,
    ) {
      try {
        const isConfirm = await confirm(
          "Are you sure you want to delete this forum ?",
        );
        if (!isConfirm) {
          return;
        }
        setLoadingState(true);
        let res = await deleteApi(apiUrl.forum.delete(item_id));
        let tempLists = [...forums];
        tempLists?.filter((e) => e?.id !== item_id);
        setForum(tempLists);
        if (typeof callbackHandler?.onSuccess === "function") {
          await callbackHandler.onSuccess(res?.data);
        }
        setSuccessState(true, "Forum deleted successfully");
      } catch (err) {
        setErrorState(true, err?.message);
        if (typeof callbackHandler.onError === "function") {
          await callbackHandler.onError(err);
        }
      } finally {
        setLoadingState(false);
      }
    },
    deleteCommentHandler: async function (
      payload: DeleteCommentPayloadInterface,
      callbackHandler: HandlerCallbackInterface,
    ) {
      try {
        const isConfirm = await confirm("Are you sure you want to delete?");
        if (!isConfirm) {
          return;
        }
        let res: any;
        if (payload?.type === "comment") {
          res = await deleteApi(
            apiUrl.forum.delete_comment(payload?.forum_id, payload?.comment_id),
          );
          let tempDetails = { ...details };
          let tempComments = [...details?.comments];
          tempComments = tempComments?.filter(
            (e) => e?.id !== payload?.comment_id,
          );
          tempDetails.comments = tempComments;
          tempDetails.total_comments = tempDetails?.comments?.length;
          // for lists
          let tempForums = [...forums];
          let tempMyForums = [...myForums];
          let forumFindIndex = tempForums?.findIndex(
            (e) => e?.id === payload?.forum_id,
          );
          let myForumFindIndex = tempMyForums?.findIndex(
            (e) => e?.id === payload?.forum_id,
          );
          if (forumFindIndex > -1) {
            tempForums[forumFindIndex].total_comments =
              tempDetails?.comments?.length;
            setForum(tempForums);
          }
          if (myForumFindIndex > -1) {
            tempForums[forumFindIndex].total_comments =
              tempDetails?.comments?.length;
            setMyForum(tempMyForums);
          }
          setDetails(tempDetails);
        }
        if (payload?.type === "reply") {
          let tempDetails = { ...details };
          let tempComments = [...details?.comments];
          let commentIndex = tempComments?.findIndex(
            (e) => e?.id === payload?.comment_id,
          );
          if (commentIndex > -1) {
            tempComments[commentIndex].replies = tempComments[
              commentIndex
            ]?.replies?.filter((e) => e?.id !== payload?.reply_id);
            tempDetails.comments = tempComments;
            setDetails(tempDetails);
          }
          res = await deleteApi(
            apiUrl.forum.delete_reply(
              payload?.forum_id,
              payload?.comment_id,
              payload?.reply_id,
            ),
          );
        }

        if (typeof callbackHandler?.onSuccess === "function") {
          await callbackHandler.onSuccess(res?.data);
        }
      } catch (err) {
        setErrorState(true, err?.message);
        if (typeof callbackHandler.onError === "function") {
          await callbackHandler.onError(err);
        }
      } finally {
        setLoadingState(false);
      }
    },
    voteHandler: async function (
      payload: VotePayloadInterface,
      callbackHandler: HandlerCallbackInterface,
    ) {
      let res: any;
      const apiPayload = {
        type: payload?.vote_type,
      };
      const tempDetails = { ...details };
      if (payload?.type === "forum") {
        const isLikeFound = tempDetails?.likes?.findIndex(
          (e) => e?.user_id === profileDetails?.id,
        );
        if (isLikeFound > -1) {
          tempDetails.likes[isLikeFound].type = payload?.vote_type;
          tempDetails.likes[isLikeFound].reacted_on =
            new Date()?.toDateString();
        } else {
          tempDetails.likes?.push({
            type: payload?.vote_type,
            reacted_on: new Date()?.toDateString(),
            user_id: profileDetails?.entity_id || profileDetails?.id,
            name: profileDetails?.name,
            id: Math.random()?.toString(),
          });
        }
        tempDetails.total_likes = (() => {
          return tempDetails?.likes?.filter(
            (e) => e?.type === VoteTypeEnum.LIKE,
          )?.length;
        })();
        tempDetails.total_dis_likes = (() => {
          return tempDetails?.likes?.filter(
            (e) => e?.type === VoteTypeEnum.DISLIKE,
          )?.length;
        })();
        setDetails(tempDetails);
        res = await putApi(
          apiUrl.forum.put_vote(payload?.forum_id),
          apiPayload,
        );
      } else {
        // for comments
        const tempComments = [...tempDetails?.comments];
        const isCommentFound = tempComments?.findIndex(
          (e) => e?.id === payload?.comment_id,
        );
        if (isCommentFound > -1) {
          const tempCommentDetails = { ...tempComments?.[isCommentFound] };
          const isLikeFound = tempCommentDetails?.likes?.findIndex(
            (e) => e?.user_id === profileDetails?.id,
          );
          if (isLikeFound > -1) {
            tempCommentDetails.likes[isLikeFound].type = payload?.vote_type;
            tempCommentDetails.likes[isLikeFound].reacted_on =
              new Date()?.toDateString();
          } else {
            tempCommentDetails.likes?.push({
              type: payload?.vote_type,
              reacted_on: new Date()?.toDateString(),
              user_id: profileDetails?.entity_id || profileDetails?.id,
              name: profileDetails?.name,
              id: Math.random()?.toString(),
            });
          }
          // update tempComment
          tempComments[isCommentFound] = tempCommentDetails;
          tempDetails.comments = tempComments;
          setDetails(tempDetails);
        }

        res = await putApi(
          apiUrl.forum.put_vote_comment(payload?.forum_id, payload?.comment_id),
          apiPayload,
        );
      }

      if (typeof callbackHandler?.onSuccess === "function") {
        await callbackHandler.onSuccess(res?.data);
      }
    },
    commentHandler: async function (
      payload: CommentPayloadInterface,
      callbackHandler: HandlerCallbackInterface,
    ) {
      try {
        setLoadingState(true);
        let res: any;

        const apiPayload = {
          type: "text",
          comments: payload?.comments,
        };
        if (payload?.type === "comment") {
          if (payload?.action === "create") {
            res = await putApi(
              apiUrl?.forum?.put_addComment(payload?.forum_id),
              apiPayload,
            );
            setDetails(res?.data);
          }
          if (payload?.action === "edit") {
            res = await putApi(
              apiUrl?.forum?.put_editComment(
                payload?.forum_id,
                payload?.comment_id,
              ),
              apiPayload,
            );
            setDetails(res?.data?.data);
          }
        }
        if (payload?.type === "reply") {
          if (payload?.action === "create") {
            res = await putApi(
              apiUrl?.forum?.put_addReply(
                payload?.forum_id,
                payload?.comment_id,
              ),
              apiPayload,
            );
            setDetails(res?.data?.data);
          }
          if (payload?.action === "edit") {
            res = await putApi(
              apiUrl?.forum?.put_editReply(
                payload?.forum_id,
                payload?.comment_id,
                payload?.reply_id,
              ),
              apiPayload,
            );
            setDetails(res?.data);
          }
        }
        if (typeof callbackHandler?.onSuccess === "function") {
          await callbackHandler.onSuccess(res?.data);
        }
      } catch (err) {
        setErrorState(true, err?.message);
      } finally {
        setLoadingState(false);
      }
    },
  };

  const contextValues = {
    isLoading,
    isMyForumLoading,
    forums,
    isDetailsLoading,
    details,
    myForums,
    handlers: dataHandlers,
  };

  return (
    <ForumContext.Provider value={contextValues}>
      <Outlet />
    </ForumContext.Provider>
  );
};

export default DataContextProvider;
