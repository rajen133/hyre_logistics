import { useAppContext } from "context";
import { AccessPolicyEnum, UserType } from "interfaces";
import { hasAccessPolicy } from "utils";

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

  const isDevelopmentMode = import.meta.env.DEV;

  const canAccessPolicy = (policy?: AccessPolicyEnum | null) =>
    hasAccessPolicy(userDetails, policy);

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
    accessPolicies: userDetails?.accessPolicies ?? {},
    canAccessPolicy,
    canAccessRequirement: canAccessPolicy,
  };
}

export default UseAuthorization;
