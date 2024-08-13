import React from "react";
import { BreadcrumbInterface, BusinessPermissionEnum } from "interfaces";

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
  permission?: BusinessPermissionEnum;
  hideProfileDetails?: boolean;
}
