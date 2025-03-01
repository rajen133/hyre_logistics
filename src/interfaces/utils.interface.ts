import { AppIconType } from "interfaces";
import type { TableColumnProps } from "antd";
import * as React from "react";

export interface INavigationItem {
  name: string; // Navigation title
  description?: string; // Description of the navigation item
  path?: string; // Page link
  icon?: AppIconType;
  children?: INavigationItem[];
  showInMenu?: boolean; // show in tab; not inside more
  canAccessBy?: string; // User role required for access
}

export interface ITableColumns<Type> extends TableColumnProps<Type> {}

interface SelectOptionType {
  disabled?: boolean;
  className?: string;
  title?: string;
  [name: string]: any;
}
export interface ISelectOption extends SelectOptionType {
  label?: React.ReactNode;
  value?: string | number | null;
  children?: Omit<SelectOptionType, "children">[];
}

export interface CallbackFunction {
  onSuccess?: (res: any) => Promise<any>;
  onError?: (error: any) => Promise<any>;
}
