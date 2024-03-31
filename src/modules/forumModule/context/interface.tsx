import {
  AssignmentInterface,
  ForumInterface,
  HandlerCallbackInterface,
  VoteTypeEnum,
} from "interfaces";

export interface ForumDataContextInterface {
  isLoading: boolean;
  isMyForumLoading: boolean;
  isDetailsLoading: boolean;
  forums: ForumInterface[];
  myForums: ForumInterface[];
  details: ForumInterface;

  handlers: {
    getForumHandler(query?: any): any;
    getMyForumHandler(query?: any): any;
    getDetailsHandler(item_id?: string): any;
    voteHandler(
      payload: VotePayloadInterface,
      callbackHandler?: HandlerCallbackInterface,
    ): any;
    commentHandler(
      payload: CommentPayloadInterface,
      callbackHandler?: HandlerCallbackInterface,
    ): any;
    editForumHandler(
      payload: any,
      callbackHandler?: HandlerCallbackInterface,
    ): any;
    deleteForumHandler(
      item_id: string,
      callbackHandler?: HandlerCallbackInterface,
    ): any;
    deleteCommentHandler(
      payload: DeleteCommentPayloadInterface,
      callbackHandler?: HandlerCallbackInterface,
    ): any;
    getAssignmentDetailsHandler(id: string): Promise<AssignmentInterface>;
  };
}

export interface VotePayloadInterface {
  type: "forum" | "comment";
  forum_id: string;
  comment_id?: string;
  vote_type: VoteTypeEnum;
}

export interface CommentPayloadInterface {
  type: "reply" | "comment";
  action: "create" | "edit";
  forum_id: string;
  comment_id?: string;
  reply_id?: string;
  comments?: string;
}
export interface DeleteCommentPayloadInterface {
  type: "reply" | "comment";
  forum_id: string;
  comment_id: string;
  reply_id?: string;
}
