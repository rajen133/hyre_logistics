import React from "react";
import { Modal } from "antd";

interface IProps {
  title?: React.ReactNode;
  children?: React.ReactNode;
  onCancel?: (e: any) => void;
  width?: string | number;
  [key: string]: any;
}
function MyModal({ title, children, onCancel, width, ...rest }: IProps) {
  return (
    <Modal
      open
      width={width}
      closable={typeof onCancel === "function"}
      footer={rest.onOk ? undefined : null}
      title={title}
      onCancel={(e) => onCancel?.(e)}
      {...rest}
    >
      {children}
    </Modal>
  );
}

export default MyModal;
