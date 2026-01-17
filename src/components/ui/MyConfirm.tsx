import type { ReactNode } from "react";
import { Modal } from "antd";

export interface ConfirmOptions {
  title?: ReactNode;
  content?: ReactNode;
  okText?: string;
  cancelText?: string;
  onOk?: () => void | Promise<void>;
  onCancel?: () => void;
}

function MyConfirm({
  title,
  content,
  okText,
  cancelText,
  onOk,
  onCancel,
}: ConfirmOptions) {
  return Modal.confirm({
    title: title ?? "Are you sure?",
    content,
    okText: okText ?? "Yes",
    cancelText: cancelText ?? "No",
    centered: true,
    onOk,
    onCancel,
  });
}

export default MyConfirm;
