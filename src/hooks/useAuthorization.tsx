import { useAppContext } from "context";
import { FeatureEnum, PermissionEnum, UserType } from "interfaces";
import {
  AccessMatchMode,
  getUserFeatures,
  getUserPrivileges,
  hasAccess,
  hasRequiredFeatures,
  hasRequiredPermissions,
  type AccessRequirement,
} from "utils";

function UseAuthorization() {
  const { userDetails } = useAppContext();
  const currentRole = userDetails?.userType;
  const currentUserId = userDetails?._id;
  const currentVendorId = userDetails?.vendor?._id;
  const isUser = currentRole === UserType.USER;
  const isAdmin = currentRole === UserType.HYRE;
  const isVendor =
    currentRole === UserType.INTERNATIONAL_CARGO_VENDOR ||
    currentRole === UserType.DOMESTIC_LOGISTIC_VENDOR;
  const kycStatus = userDetails?.kycStatus;
  const privileges = getUserPrivileges(userDetails);
  const features = getUserFeatures(userDetails);

  const isDevelopmentMode = import.meta.env.DEV;

  const canAccess = (role: UserType[] | UserType) => {
    if (role?.length < 1) return true;

    if (typeof role == "string") {
      return role === userDetails?.userType;
    } else {
      return role.some((e) => e === userDetails?.userType);
    }
  };

  const canAccessPermissions = (
    permissions: PermissionEnum[] = [],
    match: AccessMatchMode = AccessMatchMode.ANY
  ) => hasRequiredPermissions(privileges, permissions, match);

  const canAccessFeatures = (
    requestedFeatures: FeatureEnum[] = [],
    match: AccessMatchMode = AccessMatchMode.ANY
  ) => hasRequiredFeatures(privileges, requestedFeatures, match);

  const canAccessRbac = (requirement?: AccessRequirement) => hasAccess(userDetails, requirement);

  return {
    currentVendorId,
    currentRole,
    currentUserId,
    userDetails,
    kycStatus,
    isDevelopmentMode,
    isAdmin,
    isUser,
    isVendor,
    privileges,
    features,
    canAccess,
    canAccessPermissions,
    canAccessFeatures,
    canAccessRbac,
  };
}

export default UseAuthorization;
