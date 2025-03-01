import { ParamsNames, QueryNames } from "interfaces";
import { useParams, useSearchParams } from "react-router-dom";

function useQueryParams() {
  const [query] = useSearchParams();
  const params = useParams<ParamsNames>();
  const editId = params.ID;
  const isActiveList = query.get(QueryNames.INACTIVE) != "1";
  return {
    isActiveList,
    editId,
  };
}

export default useQueryParams;
