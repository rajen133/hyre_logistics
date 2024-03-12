import React, { useContext, useEffect } from "react";
import { AppContext, OptionContext } from "context";
import { ChangePasswordModal } from "contents";
import { isSkipChangePasswordCookieExists } from "utils";
import { useAuthorizationHook } from "hooks";
import { RoleTypeEnum, YearEnumStatus, YearTypeEnum } from "interfaces";

function AppStartup() {
  const {
    state: { profileDetails, isAuthenticated },
    handlers: { getLibrarySettingHandler, setActiveYearHandler },
  } = useContext(AppContext);
  const {
    options: { yearOptions },
  } = useContext(OptionContext);
  const { checkRoleType } = useAuthorizationHook();
  const isStudent = checkRoleType(RoleTypeEnum.STUDENT);
  useEffect(() => {
    if (isAuthenticated && !isStudent) {
      getLibrarySettingHandler();
    }
  }, [isStudent, isAuthenticated]);
  useEffect(() => {
    if (!isAuthenticated) return;
    if (isStudent && profileDetails?.entity?.current_grade_details?.year_id) {
      setActiveYearHandler(
        profileDetails?.entity?.current_grade_details?.year_id,
      );
    } else if (yearOptions?.length > 0) {
      const academicActiveYear = yearOptions?.find(
        (e) =>
          e?.status === YearEnumStatus.ACTIVE &&
          e?.year_type?.code === YearTypeEnum.ACADEMIC,
      );
      const fiscalActiveYear = yearOptions?.find(
        (e) =>
          e?.status === YearEnumStatus.ACTIVE &&
          e?.year_type?.code === YearTypeEnum.FISCAL,
      );
      if (academicActiveYear) {
        setActiveYearHandler(academicActiveYear?.id);
      }
      if (fiscalActiveYear) {
        setActiveYearHandler(fiscalActiveYear?.id, true);
      }
    }
  }, [isAuthenticated, yearOptions, isStudent, profileDetails]);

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
