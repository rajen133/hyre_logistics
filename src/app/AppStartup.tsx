import React, { useContext, useEffect } from "react";
import { AppContext, OptionContext } from "context";
import { ChangePasswordModal } from "contents";
import { isSkipChangePasswordCookieExists } from "utils";
import { useAuthorizationHook } from "hooks";
import {
  BusinessPermissionEnum,
  CountryEnum,
  PermissionEnum,
  RoleTypeEnum,
  YearEnumStatus,
  YearTypeEnum,
} from "interfaces";

function AppStartup() {
  const {
    state: { profileDetails, isAuthenticated },
    handlers: { getLibrarySettingHandler, setActiveYearHandler },
  } = useContext(AppContext);
  const {
    options: { yearOptions, fiscalYearOptions },
    handlers,
  } = useContext(OptionContext);
  const { checkRoleType, checkHaveAccess } = useAuthorizationHook();
  const isStudent = checkRoleType(RoleTypeEnum.STUDENT);
  const isStaff = checkRoleType(RoleTypeEnum.STAFF);
  const isLocalLevel = checkRoleType(RoleTypeEnum.LOCAL_LEVEL);
  const canFetchLibrarySetting = checkHaveAccess(
    BusinessPermissionEnum.LIBRARY_SETTING,
  );
  useEffect(() => {
    if (isAuthenticated && !isStudent && canFetchLibrarySetting) {
      getLibrarySettingHandler();
    }
  }, [isStudent, isAuthenticated, canFetchLibrarySetting]);
  useEffect(() => {
    if (!isAuthenticated) return;
    if (isStudent && profileDetails?.entity?.current_grade_details?.year_id) {
      setActiveYearHandler(
        profileDetails?.entity?.current_grade_details?.year_id,
      );
    } else if (yearOptions?.length > 0) {
      const academicActiveYear =
        yearOptions?.find(
          (e) =>
            e?.status === YearEnumStatus.ACTIVE &&
            e?.year_type === YearTypeEnum.ACADEMIC,
        ) ||
        (yearOptions?.length > 0 && yearOptions?.[0]); // in case of year not active.
      const fiscalActiveYear = fiscalYearOptions?.find(
        (e) =>
          e?.status === "active" &&
          e?.year_type === YearTypeEnum.FISCAL &&
          e?.country == CountryEnum.NEPAL,
      );
      if (academicActiveYear) {
        setActiveYearHandler(academicActiveYear?.id);
      }
      if (fiscalActiveYear) {
        setActiveYearHandler(fiscalActiveYear?.id, true);
      }
    }
  }, [isAuthenticated, yearOptions, isStudent, profileDetails]);

  useEffect(() => {
    (async () => {
      if (!isAuthenticated) return;
      const isSuperAdmin = checkRoleType(RoleTypeEnum.SUPER_ADMIN);
      const haveRoomAccess = checkHaveAccess(
        PermissionEnum.VIEW_ROOM,
        null,
        "api_level_permission",
      );
      const haveFeeCategoryAccess = checkHaveAccess(
        PermissionEnum.VIEW_FEE_CATEGORY,
        null,
        "api_level_permission",
      );
      const haveRackAccess = checkHaveAccess(
        PermissionEnum.VIEW_RACK,
        null,
        "api_level_permission",
      );
      const haveSectionAccess = checkHaveAccess(
        PermissionEnum.VIEW_SECTION,
        null,
        "api_level_permission",
      );
      const haveGradeAccess = checkHaveAccess(
        PermissionEnum.VIEW_GRADE,
        null,
        "api_level_permission",
      );
      const haveHouseAccess = checkHaveAccess(
        PermissionEnum.VIEW_HOUSE,
        null,
        "api_level_permission",
      );
      const haveYearAccess = checkHaveAccess(
        PermissionEnum.VIEW_YEAR,
        null,
        "api_level_permission",
      );
      const haveBankAccess = checkHaveAccess(
        PermissionEnum.VIEW_BANK,
        null,
        "api_level_permission",
      );
      const haveSubjectAccess = checkHaveAccess(
        PermissionEnum.VIEW_SUBJECT,
        null,
        "api_level_permission",
      );
      const haveExamTypeAccess = checkHaveAccess(
        PermissionEnum.VIEW_EXAM_TYPE,
        null,
        "api_level_permission",
      );
      const haveExamAccess = checkHaveAccess(
        PermissionEnum.VIEW_EXAM,
        null,
        "api_level_permission",
      );
      const haveQuestionCategoryAccess = checkHaveAccess(
        PermissionEnum.VIEW_QUESTION_CATAGORY,
        null,
        "api_level_permission",
      );
      const haveStaffAccess = checkHaveAccess(
        PermissionEnum.VIEW_STAFF,
        null,
        "api_level_permission",
      );
      const haveBookAccess = checkHaveAccess(
        PermissionEnum.VIEW_BOOK,
        null,
        "api_level_permission",
      );
      const isOnlyAdmin = checkHaveAccess(null, RoleTypeEnum.ADMIN);
      const haveStreamAccess = checkHaveAccess(
        PermissionEnum.VIEW_STREAM,
        null,
        "api_level_permission",
      );
      const haveLevelAccess = checkHaveAccess(
        PermissionEnum.VIEW_LEVEL,
        null,
        "api_level_permission",
      );
      const haveSalaryTopicAccess = checkHaveAccess(
        PermissionEnum.VIEW_SALARY_TOPIC,
        null,
        "api_level_permission",
      );
      const haveInventoryProductAccess = checkHaveAccess(
        PermissionEnum.VIEW_PRODUCT,
        null,
        "api_level_permission",
      );
      const haveInventoryVendorAccess = checkHaveAccess(
        PermissionEnum.VIEW_VENDOR,
        null,
        "api_level_permission",
      );
      const haveSuggestionFeedbackAccess = checkHaveAccess(
        PermissionEnum.VIEW_VENDOR,
        null,
        "api_level_permission",
      ); // TODO: update permission
      await Promise.all([
        (haveInventoryProductAccess || isStudent || isStaff) &&
          handlers.getInventoryProductOptionHandler(),
        (haveSuggestionFeedbackAccess || isStudent) &&
          handlers.getGradeRoutineOptionsHandler(),
        haveInventoryVendorAccess && handlers.getInventoryVendorOptionHandler(),
        haveRoomAccess && handlers.getRoomOptionsHandler(),
        haveFeeCategoryAccess && handlers.getFeeCategoryOptionsHandler(),
        haveRackAccess && handlers.getRackOptionsHandler(),
        !isSuperAdmin && handlers.getInformationHandler(),
        haveSectionAccess && handlers.getSectionOptionsHandler(),
        haveGradeAccess && handlers.getGradeOptionsHandler(),
        haveHouseAccess && handlers.getHouseOptionsHandler(),
        haveYearAccess && handlers.getYearOptionsHandler(),
        handlers.getFiscalYearOptionsHandler(),
        haveBankAccess && handlers.getBankOptionsHandler(),
        haveSubjectAccess && handlers.getSubjectOptionsHandler(),
        haveExamTypeAccess && handlers.getExamTypeOptionsHandler(),
        haveExamAccess && handlers.getExamOptionsHandler(),
        haveQuestionCategoryAccess &&
          handlers.getQuestionCategoryOptionsHandler(),
        haveStaffAccess && handlers.getStaffOptionsHandler(),
        haveBookAccess && handlers.getBookOptionsHandler(),
        isOnlyAdmin && handlers.getUserLevelOptionHandler(),
        haveStreamAccess && handlers.getStreamOptionsHandler(),
        haveLevelAccess && handlers.getGradeLevelOptionsHandler(),
        haveSalaryTopicAccess && handlers.getSalaryTopicHandler(),
        !isSuperAdmin && handlers?.getUserOptionHandler(),
        ...(isSuperAdmin
          ? [
              handlers?.getLocalLevelOptionsHandler(),
              handlers?.getDistrictOptionsHandler(),
              handlers?.getProvinceOptionsHandler(),
            ]
          : []),
        ...(isLocalLevel ? [handlers?.getSchoolOptionsHandler()] : []),
      ]);
    })();
  }, [isAuthenticated]);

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
