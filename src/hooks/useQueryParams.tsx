import { ParamsNames, QueryNames } from "interfaces";
import { useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useScreenSize } from "./index";
import { DEFAULT_FROM_DATE, DEFAULT_TO_DATE, PageLinks } from "constant";

function useQueryParams() {
  const [query] = useSearchParams();
  const params = useParams<ParamsNames>();
  const navigate = useNavigate();
  const location = useLocation();
  const editId = params.ID;
  const { isSmScreen } = useScreenSize();
  const isActiveList = query.get(QueryNames.INACTIVE) != "1";
  const returnUrl = query.get(QueryNames.RETURN_URL);
  const from = query.get(QueryNames.FROM) || DEFAULT_FROM_DATE;
  const to = query.get(QueryNames.TO) || DEFAULT_TO_DATE;
  const status = query.get(QueryNames.STATUS);

  const getActivityPageLink = (id: string) => {
    return isSmScreen ? PageLinks.activity.details_new(id) : PageLinks.activity.details(id);
  };
  const getKycPageLink = (id: string) => {
    return isSmScreen ? PageLinks.kyc.details_new(id) : PageLinks.kyc.details(id);
  };

  const getResponsiveBackLink = () => {
    return returnUrl || PageLinks.dashboard.more;
  };

  const goToWithReturnUrl = (url: string) => {
    const [pathname, existingSearch = ""] = url.split("?");
    const nextQuery = new URLSearchParams(existingSearch);
    nextQuery.set(QueryNames.RETURN_URL, `${location.pathname}${location.search}`);

    return navigate({
      pathname,
      search: `?${nextQuery.toString()}`,
    });
  };

  const goToActivityDetails = (id: string) => {
    navigate(getActivityPageLink(id));
  };
  const goToKYCDetails = (id: string) => {
    navigate(getKycPageLink(id));
  };
  const goToSupportDetails = ({
    activity,
    order,
    thread,
  }: {
    activity?: string;
    order?: string;
    thread?: string;
  }) => {
    navigate(
      isSmScreen
        ? PageLinks.support.details_new({
            activity: activity,
            order: order,
            thread: thread,
          })
        : PageLinks.support?.details({
            activity: activity,
            order: order,
            thread: thread,
          })
    );
  };
  return {
    isActiveList,
    editId,
    from,
    to,
    status,
    getResponsiveBackLink,
    getKycPageLink,
    goToActivityDetails,
    goToKYCDetails,
    goToSupportDetails,
    goToWithReturnUrl,
    getActivityPageLink,
  };
}

export default useQueryParams;
