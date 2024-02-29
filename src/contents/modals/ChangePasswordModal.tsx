import React, { useContext, useState } from "react";
import { ChangePasswordForm } from "contents";
import { BoxModal } from "components";
import { setSkipChangePasswordCookie } from "utils";
import { AppContext } from "context";

function ChangePasswordModal({ isClosable }: { isClosable: boolean }) {
  const [isOpen, setOpen] = useState(true);
  const {
    handlers: { logoutHandler },
  } = useContext(AppContext);
  if (!isOpen) return;
  const onCloseHandler = () => {
    if (!isClosable) return false;
    setSkipChangePasswordCookie();
    setOpen(false);
  };
  return (
    <BoxModal
      title={"Change Password"}
      closeHandler={isClosable && onCloseHandler}
    >
      <div className={"flex flex-col gap-2"}>
        <ChangePasswordForm />
        <div className={"text-center"}>
          <span
            onClick={() => logoutHandler()}
            className={
              "text-primary hover:underline text-[14px] cursor-pointer"
            }
          >
            Logout
          </span>
        </div>
      </div>
    </BoxModal>
  );
}

export default ChangePasswordModal;
