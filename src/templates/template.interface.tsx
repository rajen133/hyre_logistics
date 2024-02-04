import React from "react";
import { BreadcrumbInterface, PermissionEnum } from "interfaces";

export interface PageTemplateInterface {
  title: string;
  breadcrumb?: BreadcrumbInterface[];
  children: any;
  isFloatingLogButton?: boolean;
  transparentBg?: boolean;
  haveBackPath?: {
    name: string;
    path?: string;
  };
  permission?: PermissionEnum;
}
