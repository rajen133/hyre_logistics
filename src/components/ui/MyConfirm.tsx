import type { ReactNode } from "react";
import { Modal, type ButtonProps } from "antd";

export interface ConfirmOptions {
  title?: ReactNode;
  content?: ReactNode;
  okText?: string;
  cancelText?: string;
  onOk?: () => void | Promise<void>;
  onCancel?: () => void;
  okButtonProps?: ButtonProps;
  cancelButtonProps?: ButtonProps;
}

function MyConfirm({
  title,
  content,
  okText,
  cancelText,
  onOk,
  onCancel,
  okButtonProps,
  cancelButtonProps,
}: ConfirmOptions) {
  return Modal.confirm({
    title: title ?? "Are you sure?",
    content,
    okText: okText ?? "Yes",
    cancelText: cancelText ?? "No",
    centered: true,
    onOk,
    onCancel,
    okButtonProps,
    cancelButtonProps,
  });
}

export default MyConfirm;
