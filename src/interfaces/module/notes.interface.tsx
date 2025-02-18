import { GradeGroupFormFieldInterface } from "interfaces";

export enum NotePublishedEnum {
  PUBLISHED = "published",
  UNPUBLISHED = "un-published",
}
export interface NoteInterface extends GradeGroupFormFieldInterface {
  id: string;
  genre: string;
  subject_id: string;
  name: string;
  slug: string;
  description: string;
  cover_image: string;
  is_published: NotePublishedEnum;
  file: string[];
  resource_link: string;
  note_id?: string;
}
