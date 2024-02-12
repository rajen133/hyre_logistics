import React, { useContext } from "react";
import { AppContext } from "context";
import { ChangePasswordModal } from "contents";
import { isSkipChangePasswordCookieExists } from "utils";

function AppStartup() {
  const {
    state: { profileDetails, isAuthenticated },
  } = useContext(AppContext);
  const showPasswordChangeModal = (() => {
    if (!isAuthenticated) return false;
    if (profileDetails?.change_password === "force") {
      return true;
    }
    return (
      profileDetails?.change_password === "recommended" &&
      !isSkipChangePasswordCookieExists()
    );
  })();
  const isPasswordShippable = profileDetails?.change_password === "recommended";

  return (
    <>
      {showPasswordChangeModal && (
        <ChangePasswordModal isClosable={isPasswordShippable} />
      )}
    </>
  );
}

export default AppStartup;
