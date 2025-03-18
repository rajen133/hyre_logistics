import { useAppContext } from "context";

function UseAuthorization() {
  const { userDetails } = useAppContext();
  const currentRole = userDetails?.userType;
  const currentUserId = userDetails?._id;
  const currentVendorId = userDetails?.vendor?._id;
  return {
    currentVendorId,
    currentRole,
    currentUserId,
    userDetails,
  };
}

export default UseAuthorization;
