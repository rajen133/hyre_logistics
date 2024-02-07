import React, { useContext } from "react";
import {
  NavLinkInterface,
  BusinessPermissionEnum,
  PermissionEnum,
} from "interfaces";
import { AppContext } from "../context";

function useAuthorizationHook() {
  const {
    state: { profileDetails },
  } = useContext(AppContext);

  function checkHaveAccess(
    permissionKey?: BusinessPermissionEnum | PermissionEnum,
    isAdminOnly?: boolean,
    checkType:
      | "business_level_permission"
      | "api_level_permission" = "business_level_permission"
  ): boolean {
    if (isAdminOnly && profileDetails?.role?.slug !== "admin") {
      return false;
    }
    if (profileDetails?.role?.slug === "admin") {
      return true;
    }
    if (!permissionKey) {
      return true;
    }
    if (checkType === "api_level_permission") {
      return !!profileDetails?.permissions?.includes(
        permissionKey as PermissionEnum
      );
    }
    return !!profileDetails?.business_permission?.includes(
      permissionKey as BusinessPermissionEnum
    );
  }

  function getAuthorizeNavLinks(
    navLinks: NavLinkInterface[]
  ): NavLinkInterface[] {
    let authorizeNavLinks = [];
    navLinks.forEach((parentLink) => {
      if (!parentLink?.children || parentLink?.children?.length == 0) {
        if (checkHaveAccess(parentLink?.slug, parentLink?.isAdminOnly)) {
          authorizeNavLinks.push(parentLink);
        }
      } else {
        let authorizeSubNavLinks = [];
        parentLink?.children?.forEach((childLink) => {
          if (checkHaveAccess(childLink?.slug, childLink?.isAdminOnly)) {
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
    checkHaveAccess,
    getAuthorizeNavLinks,
  };
}

export default useAuthorizationHook;
