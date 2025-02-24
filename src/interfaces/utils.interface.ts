import { AppIconType } from "interfaces";

export interface INavigationItem {
  name: string; // Navigation title
  description?: string; // Description of the navigation item
  path?: string; // Page link
  icon?: AppIconType;
  children?: INavigationItem[];
  showInMenu?: boolean; // show in tab; not inside more
  canAccessBy?: string; // User role required for access
}
