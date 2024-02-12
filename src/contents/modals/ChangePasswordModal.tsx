import React, { useState } from "react";
import { ChangePasswordForm } from "contents";
import { BoxModal } from "components";
import { setSkipChangePasswordCookie } from "utils";

function ChangePasswordModal({ isClosable }: { isClosable: boolean }) {
  const [isOpen, setOpen] = useState(true);
  if (!isOpen) return;
  const onCloseHandler = () => {
    if (!isClosable) return false;
    setSkipChangePasswordCookie();
    setOpen(false);
  };
  return (
    <BoxModal title={"Change Password"} closeHandler={onCloseHandler}>
      <ChangePasswordForm />
    </BoxModal>
  );
}

export default ChangePasswordModal;
