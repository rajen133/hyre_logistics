import { useAppContext } from "context";
import { KycStatusEnum } from "interfaces";

function UseAuthorization() {
  const { userDetails } = useAppContext();
  const currentRole = userDetails?.userType;
  const currentUserId = userDetails?._id;
  const currentVendorId = userDetails?.vendor?._id;
  const kycStatus = userDetails?.kycStatus;

  return {
    currentVendorId,
    currentRole,
    currentUserId,
    userDetails,
    kycStatus,
  };
}

export default UseAuthorization;
