import { RoleTypeEnum } from "interfaces";

export interface NameValueTextInterface {
  name: string;
  value: string | number | JSX.Element | JSX.Element[];
  nameStyle?: string;
  valueStyle?: string;
  containerStyle?: string;
  isLoading?: boolean;
  alignDirection?: "col" | "row";
  onValueClickHandler?(): any;
  abbreviation?: string;
  isNiceToHave?: boolean;
  isLink?: boolean;
}

export interface UserTableProfileInterface {
  user_id?: string;
  details?: {
    firstName?: string;
    middleName?: string;
    lastName?: string;
    profile?: string;
    role?: string;
    userName?: string;
  };
  configuration?: {
    showBgColor?: boolean;
    size?: "sm" | "default";
  };
  onClick?(): any;
}
