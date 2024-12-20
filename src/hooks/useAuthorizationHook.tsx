import { useContext } from "react";
import {
  BusinessPermissionEnum,
  MarkCategoryEnum,
  NavLinkInterface,
  PermissionEnum,
  RoleTypeEnum,
} from "interfaces";
import { AppContext } from "context";

function useAuthorizationHook() {
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const preference = profileDetails?.preference?.features;
  const showHouse = preference?.show_house || false;
  const showStream = preference?.show_stream || false;
  const showLevel = preference?.show_level || false;
  const canHaveCASMarks =
    profileDetails?.preference?.marks_category?.some(
      (e) => e == MarkCategoryEnum.CAS,
    ) || false;
  const canHavePRMarks =
    profileDetails?.preference?.marks_category?.some(
      (e) => e == MarkCategoryEnum.PRACTICAL,
    ) || false;
  const canHaveTHMarks =
    profileDetails?.preference?.marks_category?.some(
      (e) => e == MarkCategoryEnum.THEORY,
    ) || false;
  const isLocalLevelManaged =
    profileDetails?.preference?.local_level_managed || false;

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
          )
        ) {
          authorizeNavLinks.push(parentLink);
        }
      } else {
        let authorizeSubNavLinks = [];
        parentLink?.children?.forEach((childLink) => {
          if (childLink?.name == "House" && !showHouse) {
            return;
          }
          if (childLink?.name == "Level" && !showLevel) {
            return;
          }
          if (childLink?.name == "Stream" && !showStream) {
            return;
          }
          if (
            checkHaveAccess(
              childLink?.business_permission_slug,
              childLink?.only_for,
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
