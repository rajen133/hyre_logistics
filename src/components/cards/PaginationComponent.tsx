import React, { useContext } from "react";
import ReactPaginate from "react-paginate";
import { AppContext } from "context";

function PaginationComponent({
  totalDocs,
  currentPage,
  setCurrentPage,
  pageLimit,
}: {
  totalDocs: number;
  currentPage?: number;
  pageLimit?: number;
  setCurrentPage?(value: number): any;
}) {
  const {
    handlers: { setPageLimitHandler },
  } = useContext(AppContext);
  const onChangeHandler = ({ selected }) => {
    setCurrentPage(selected + 1);
  };
  const totalPageCount = Math.ceil(totalDocs / pageLimit);
  const paginationRange = [10, 20, 30, 40, 100, 200, 300, 400, 500];
  return (
    <div className={"flex gap-5 justify-between items-center py-5 flex-row"}>
      <div className={" text-[#00040E] "}>
        Showing{" "}
        <select
          className={
            "text-[12px] h-[35px] p-0 border-gray-400 mx-2 px-2 rounded-md"
          }
          onChange={(e) => setPageLimitHandler(parseInt(e?.target?.value))}
          value={pageLimit}
        >
          {paginationRange?.map((e) => {
            return (
              <option key={e} value={e}>
                {e}
              </option>
            );
          })}
        </select>
        entries of {totalDocs || 0}.
      </div>
      <ReactPaginate
        forcePage={currentPage - 1}
        pageLinkClassName={`flex items-center justify-center h-[35px] w-[35px]`}
        activeClassName={`cursor-pointer flex items-center justify-center bg-primary text-white rounded-md h-[35px] w-[35px] `}
        pageClassName={`cursor-pointer  text-black`}
        disabledClassName={`cursor-pointer  `}
        breakClassName={"item break-md "}
        disabledLinkClassName={"mr-2"}
        nextLinkClassName={"ml-2"}
        breakLabel={"..."}
        breakLinkClassName={"text-[30px]"}
        containerClassName={"flex gap-1 items-center"}
        nextClassName={`cursor-pointer`}
        previousClassName={`cursor-pointer`}
        nextLabel=" >"
        previousLabel="< "
        onPageChange={onChangeHandler}
        marginPagesDisplayed={4}
        pageRangeDisplayed={5}
        pageCount={totalPageCount}
        renderOnZeroPageCount={null}
      />
    </div>
  );
}

export default PaginationComponent;
