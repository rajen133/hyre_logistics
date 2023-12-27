import React, { useEffect, useState } from "react";
import Skeleton from "react-loading-skeleton";

import { IconTypeEnum, TableInterface, TableRowInterface } from "interfaces";
import "./styles.css";
import { getIconHelper } from "utils";

const TableComponent = ({ loading, column, dataSource }: TableInterface) => {
  const [tempData, setTempData] = useState([]);
  const [sortStatus, setSortStatus] = useState(0); // 0=unsorted, 1=asc. sorted, 2=desc. sorted
  const SortIcon = getIconHelper(IconTypeEnum.SORT);
  useEffect(() => {
    if (dataSource?.length > 0) {
      setTempData(dataSource);
    }
  }, [dataSource]);
  const onSortHandler = (dataIndex) => {
    let data = [...tempData];
    data = data?.sort((a, b) => {
      const aValue = sortStatus !== 1 ? a?.[dataIndex] : b?.[dataIndex];
      const bValue = sortStatus !== 1 ? b?.[dataIndex] : a?.[dataIndex];
      return typeof bValue === "string"
        ? aValue?.localeCompare(bValue)
        : aValue - bValue;
    });
    setSortStatus((e) => (e == 1 ? 2 : 1));
    setTempData(data);
  };

  if (!loading?.isLoading && tempData?.length < 1) {
    return <div className="text-center w-full bg-blue-50 p-1 ">No data</div>;
  }
  return (
    <>
      <table className="table rounded-full text-left  w-full text-[14px] rounded-md  table-auto ">
        <thead className="select-none w-full bg-gray-50 border-b-2 whitespace-nowrap">
          {column.map((e, index) => {
            const shouldSort = e?.sort?.dataIndex;
            return (
              <th
                onClick={() => shouldSort && onSortHandler(e?.sort?.dataIndex)}
                scope="col"
                className={`px-2 py-2 text-gray-700 text-[14px]`}
                key={index}
              >
                <div
                  className={`flex items-center justify-between  ${
                    shouldSort && "cursor-pointer  hover:opacity-80"
                  }`}
                >
                  {e?.title}
                  {shouldSort && <SortIcon className={"text-[22px]"} />}
                </div>
              </th>
            );
          })}
        </thead>
        <tbody>
          {loading?.isLoading
            ? Array.apply(0, new Array(loading?.loadingRow || 8)).map(
                (e, key) => {
                  return (
                    <TableRow
                      key={key}
                      index={key}
                      column={column}
                      isLoading={true}
                    />
                  );
                }
              )
            : tempData?.map((item, key) => (
                <TableRow
                  key={key}
                  index={key}
                  column={column}
                  isLoading={false}
                  item={item}
                />
              ))}
        </tbody>
      </table>
    </>
  );
};

export default TableComponent;

export const TableRow = ({
  index,
  column,
  isLoading,
  item,
}: TableRowInterface) => {
  return (
    <tr className={`table_row `}>
      {column?.map((e, key) => (
        <td className="px-2 py-3" key={key}>
          {isLoading ? (
            <div data-testid={"loading-skeleton"}>
              <Skeleton />
            </div>
          ) : (
            typeof e?.render === "function" && e?.render(item, index)
          )}
        </td>
      ))}
    </tr>
  );
};
