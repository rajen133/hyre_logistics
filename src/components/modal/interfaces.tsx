import React from "react";

export interface BoxModalInterface {
  title: string;
  closeHandler?();
  children?: React.ReactElement;
}
