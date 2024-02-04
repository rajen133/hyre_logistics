import React, { useContext } from "react";
import { NavLinkInterface, PermissionEnum } from "interfaces";
import { AppContext } from "../context";

function useAuthorizationHook() {
  const {
    state: { profileDetails },
  } = useContext(AppContext);

  function checkHaveAccess(
    permissionKey?: PermissionEnum,
    isAdminOnly?: boolean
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
    return !!profileDetails?.business_permission?.includes(permissionKey);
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
