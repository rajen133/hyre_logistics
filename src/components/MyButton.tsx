import React from "react";
import type { ButtonProps } from "antd";
import { Button } from "antd";
import { getIconsHandler } from "utils";
import { AppIconType } from "interfaces";

interface IProps extends ButtonProps {
  iconType?: AppIconType;
}
function MyButton({ name, variant, iconType, ...props }: IProps) {
  const Icon = getIconsHandler(iconType);
  return (
    <Button
      color={props?.color || "default"}
      name={name}
      size={props?.size || "large"}
      variant={variant || "solid"}
      icon={iconType && <Icon />}
      {...props}
    >
      {name}
    </Button>
  );
}

export default MyButton;
