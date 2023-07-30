import React from "react";

export interface NavLinkInterface {
  icon?: React.ElementType;
  name: string;
  path?: string;
  children?: NavLinkInterface[];
}

export interface BreadcrumbInterface {
  name?: string;
  path?: string;
}
