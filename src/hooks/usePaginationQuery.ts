import { PAGE_SIZE, PAGE_SIZE_OPTIONS } from "constant";
import { QueryNames } from "interfaces";
import { useSearchParams } from "react-router-dom";

type Options = {
  defaultPage?: number;
  defaultPageSize?: number;
  pageKey?: string;
  pageSizeKey?: string;
  pageSizeOptions?: number[];
};

function usePaginationQuery({
  defaultPage = 1,
  defaultPageSize = PAGE_SIZE,
  pageKey = QueryNames.PAGE,
  pageSizeKey = QueryNames.PAGE_SIZE,
  pageSizeOptions = PAGE_SIZE_OPTIONS,
}: Options = {}) {
  const [searchParams, setSearchParams] = useSearchParams();

  const rawPage = Number(searchParams.get(pageKey));
  const rawPageSize = Number(searchParams.get(pageSizeKey));

  const page = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : defaultPage;
  const pageSize = pageSizeOptions.includes(rawPageSize) ? rawPageSize : defaultPageSize;

  const setPagination = (nextPage: number, nextPageSize: number = pageSize) => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      params.set(pageKey, `${nextPage}`);
      params.set(pageSizeKey, `${nextPageSize}`);
      return params;
    });
  };

  const handlePaginationChange = (nextPage: number, nextPageSize: number = pageSize) => {
    const normalizedPageSize = pageSizeOptions.includes(nextPageSize) ? nextPageSize : pageSize;
    const normalizedPage = normalizedPageSize !== pageSize ? defaultPage : nextPage;
    setPagination(normalizedPage, normalizedPageSize);
  };

  const resetPagination = (nextPageSize: number = pageSize) => {
    setPagination(defaultPage, nextPageSize);
  };

  return {
    handlePaginationChange,
    page,
    pageSize,
    pageSizeOptions,
    resetPagination,
    setPagination,
  };
}

export default usePaginationQuery;
