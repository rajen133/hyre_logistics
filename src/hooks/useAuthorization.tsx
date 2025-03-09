import { useAppContext } from "context";

function UseAuthorization() {
  const { userDetails } = useAppContext();
  const currentRole = userDetails?.userType;
  return {
    currentRole,
  };
}

export default UseAuthorization;
