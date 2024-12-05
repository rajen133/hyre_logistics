import React from "react";

export interface BoxModalInterface {
  title: string;
  closeHandler?(): any;
  children?: React.ReactElement;
  width?: any;
  titleFontSize?: string;
  closeSize?: string;
  CloseContent?: React.ReactElement;
}
