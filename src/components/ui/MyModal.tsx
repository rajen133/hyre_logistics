import React from "react";
import type { ModalProps } from "antd";
import { Modal } from "antd";

interface IProps extends ModalProps {}
function MyModal({ title, children, onCancel }: IProps) {
  return (
    <Modal
      closable={typeof onCancel === "function"}
      open
      footer={<></>}
      title={title}
      onCancel={(e) => onCancel(e)}
    >
      {children}
    </Modal>
  );
}

export default MyModal;
