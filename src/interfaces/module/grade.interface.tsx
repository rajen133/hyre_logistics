import { SectionInterface } from "./section.interface";

export interface GradeInterface {
  name: string;
  code: string;
  id: string;
  sections?: SectionInterface[];
  stream_ids?: string[];
  level_ids?: string[];
}

export interface LevelInterface {
  id: string;
  name: string;
  grades: string[];
  priority?: number;
}
export interface StreamInterface {
  id: string;
  name: string;
  grades: string[];
  priority?: number;
}

export interface LevelInterface {
  id: string;
  name: string;
  grades: string[];
}
export interface StreamInterface {
  id: string;
  name: string;
  level_id: string[];
}
