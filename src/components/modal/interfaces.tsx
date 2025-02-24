import React from "react";

export interface BoxModalInterface {
  title?: string;
  closeHandler?(): any;
  children?: React.ReactElement;
  width?: any;
  titleFontSize?: string;
  closeSize?: string;
  isFullSize?: boolean;
  CloseContent?: React.ReactElement;
  position?: "center" | "right";
}
