import React from "react";
import { IconTypeEnum } from "interfaces";

export interface MyButtonInterface
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  name?: string;
  isOutline?: boolean;
  isLoading?: boolean;
  iconType?: IconTypeEnum;
  colorType?:
    | "primary"
    | "danger"
    | "secondary"
    | "white"
    | "blue"
    | "dark_blue";
  iconClassName?: string;
  size?: "sm" | "md" | "lg";
}

export interface MyMoreOptionsButtonInterface {
  options?: {
    name: string;
    handler(): any;
    color?: string;
  }[];
  width?: string;
}
