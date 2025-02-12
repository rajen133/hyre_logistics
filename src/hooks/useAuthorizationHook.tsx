import { useContext } from "react";
import {
  BusinessPermissionEnum,
  MarkCategoryEnum,
  NavLinkInterface,
  PermissionEnum,
  RoleTypeEnum,
  WeekEnum,
} from "interfaces";
import { AppContext } from "context";

function useAuthorizationHook() {
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const tenantPreference = profileDetails?.tenant?.preference;
  const userPreference = profileDetails?.preference;
  const currentUserId = profileDetails?.id;
  const entity_id = profileDetails?.entity_id;
  const showHouse = tenantPreference?.features?.show_house || false;
  const showStream = tenantPreference?.features?.show_stream || false;
  const showLevel = tenantPreference?.features?.show_level || false;
  const canHaveCASMarks =
    tenantPreference?.marks_category?.some((e) => e == MarkCategoryEnum.CAS) ||
    false;
  const canHavePRMarks =
    tenantPreference?.marks_category?.some(
      (e) => e == MarkCategoryEnum.PRACTICAL,
    ) || false;
  const canHaveTHMarks =
    tenantPreference?.marks_category?.some(
      (e) => e == MarkCategoryEnum.THEORY,
    ) || false;
  const isLocalLevelManaged = tenantPreference?.local_level_managed || false;

  // get calendar related configuration
  function getCalendarConfiguration() {
    const weedEnds =
      tenantPreference?.weekend?.length > 0
        ? tenantPreference?.weekend
        : [WeekEnum.SAT];
    const calendarLanguage = userPreference?.default_language;
    const calendarMode = userPreference?.default_datepicker;
    return {
      weedEnds,
      calendarLanguage,
      calendarMode,
    };
  }

  function checkRoleType(roleType: RoleTypeEnum[] | RoleTypeEnum): boolean {
    if (typeof roleType === "string") {
      return profileDetails?.role?.slug == roleType;
    }
    return roleType?.some((e) => e == profileDetails?.role?.slug);
  }
  function checkHaveAccess(
    permissionKey?:
      | BusinessPermissionEnum
      | PermissionEnum
      | BusinessPermissionEnum[],
    onlyFor?: RoleTypeEnum | RoleTypeEnum[], // can access by only this role
    checkType:
      | "business_level_permission"
      | "api_level_permission" = "business_level_permission",
    alsoFor?: RoleTypeEnum | RoleTypeEnum[], // can access, if not have permission
  ): boolean {
    if (onlyFor && !checkRoleType(onlyFor)) {
      return false;
    }
    if (profileDetails?.role?.slug === RoleTypeEnum.ADMIN) {
      return true;
    }
    if (!permissionKey) {
      return true;
    }
    if (checkType === "api_level_permission") {
      return (
        !!profileDetails?.permissions?.includes(
          permissionKey as PermissionEnum,
        ) || checkRoleType(alsoFor)
      );
    }

    if (Array.isArray(permissionKey)) {
      let hasPermission = (() => {
        let status = false;
        permissionKey?.forEach((e) => {
          if (profileDetails?.business_permission?.includes(e)) {
            status = true;
          }
        });
        return status;
      })();
      return hasPermission || checkRoleType(alsoFor);
    }

    return (
      !!profileDetails?.business_permission?.includes(
        permissionKey as BusinessPermissionEnum,
      ) || checkRoleType(alsoFor)
    );
  }

  function getAuthorizeNavLinks(
    navLinks: NavLinkInterface[],
  ): NavLinkInterface[] {
    let authorizeNavLinks = [];
    navLinks.forEach((parentLink) => {
      if (!parentLink?.children || parentLink?.children?.length == 0) {
        if (
          checkHaveAccess(
            parentLink?.business_permission_slug,
            parentLink?.only_for,
            "business_level_permission",
            parentLink?.also_for,
          )
        ) {
          authorizeNavLinks.push(parentLink);
        }
      } else {
        let authorizeSubNavLinks = [];
        parentLink?.children?.forEach((childLink) => {
          if (
            (childLink?.name == "House" && !showHouse) ||
            (childLink?.name == "Level" && !showLevel) ||
            (childLink?.name == "Stream" && !showStream)
          ) {
            return;
          }

          if (
            checkHaveAccess(
              childLink?.business_permission_slug,
              childLink?.only_for,
              "business_level_permission",
              childLink?.also_for,
            )
          ) {
            authorizeSubNavLinks.push(childLink);
          }
        });
        if (authorizeSubNavLinks?.length > 0) {
          parentLink.children = authorizeSubNavLinks;
          authorizeNavLinks.push(parentLink);
        }
      }
    });
    return authorizeNavLinks;
  }

  return {
    checkRoleType,
    checkHaveAccess,
    getAuthorizeNavLinks,
    getCalendarConfiguration,
    currentUserId,
    entity_id,
    tenantPreference,
    userPreference,
    showHouse,
    showStream,
    showLevel,
    canHaveCASMarks,
    canHavePRMarks,
    canHaveTHMarks,
    isLocalLevelManaged,
  };
}

export default useAuthorizationHook;
