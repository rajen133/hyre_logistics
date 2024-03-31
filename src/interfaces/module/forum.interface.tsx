import { RoleTypeEnum } from "interfaces";

export enum ForumStatusEnum {
  CLOSED = "closed",
  OPEN = "open",
}
export enum ForumCategoryEnum {
  ASSIGNMENT = "assignment",
}
export enum VoteTypeEnum {
  LIKE = "like",
  DISLIKE = "dislike",
  UNLIKE = "un-like",
}
export interface LikeInterface {
  id: string;
  name: string;
  reacted_on: string;
  type: VoteTypeEnum;
  user_id: string;
}
export interface CommentInterface {
  commented_on: string;
  comments: string;
  id: string;
  likes: LikeInterface[];
  name: string;
  replies: CommentInterface[];
  type: "text";
  user_id: string;
}
export enum ForumVisibilityEnum {
  PRIVATE = 0,
}
export interface ForumInterface {
  id: string;
  title: string;
  description: string;
  category: ForumCategoryEnum;
  visibility: ForumVisibilityEnum;
  tagged: string[];
  file: any;
  resource_id: string;
  added: {
    added_on: string;
    id: string;
    name: string;
    type: RoleTypeEnum;
  };
  date: string;
  status: ForumStatusEnum;
  added_by: string;
  comments: CommentInterface[];
  likes: LikeInterface[];
  tags: string[];
  total_comments: number;
  total_likes: number;
  total_dis_likes: number;
  created_at: string;
  updated_at: string;
  deleted_at: string;
  deleted_by: any;
  audit: any[];
}
