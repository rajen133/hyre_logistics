import React, { useContext, useEffect, useMemo, useState } from "react";
import Skeleton from "react-loading-skeleton";
import { DragDropContext, Draggable, Droppable } from "react-beautiful-dnd";

import { IconTypeEnum, TableInterface, TableRowInterface } from "interfaces";
import "./styles.css";
import { getIconHelper } from "utils";
import { PaginationComponent } from "components";
import { usePageQueryHook } from "hooks";
import { AppContext } from "context";

const TableComponent = ({
  loading,
  column,
  dataSource,
  draggable,
  onRowClickHandler,
  selectable,
  containerStyle,
  havePagination,
  footer,
}: TableInterface) => {
  const [tempData, setTempData] = useState([]);
  const { current_page, setCurrentPageHandler } = usePageQueryHook();
  const [selectedListIndex, setSelectedListIndex] = useState([]);
  const [sortStatus, setSortStatus] = useState(0); // 0=unsorted, 1=asc. sorted, 2=desc. sorted
  const SortIcon = getIconHelper(IconTypeEnum.SORT);
  const SelectedIcon = getIconHelper(IconTypeEnum.SELECTED);
  const NotAllSelectedIcon = getIconHelper(IconTypeEnum.NOT_ALL_SELECTED);
  const UnSelectedIcon = getIconHelper(IconTypeEnum.UN_SELECTED);
  const {
    state: { pageLimit },
  } = useContext(AppContext);
  useEffect(() => {
    if (current_page > 1) {
      setCurrentPageHandler(1);
    }
  }, [dataSource]);

  useEffect(() => {
    if (havePagination) {
      let tempData = [...dataSource];
      const endOffset = current_page + pageLimit;
      const currentItems = tempData?.slice(current_page, endOffset);
      if (tempData?.length < endOffset) {
        setTempData(tempData);
      } else {
        setTempData(currentItems);
      }
    } else {
      setTempData(dataSource || []);
    }
  }, [current_page, havePagination, dataSource, pageLimit]);

  const onSortHandler = (dataIndex: number) => {
    let data = [...dataSource];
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
  const onSelectRowHandler = (index: number, isFromHeader?: boolean) => {
    let tempSelectedIndex = [...selectedListIndex];
    if (isFromHeader) {
      const isAllSelected = tempData?.length === selectedListIndex?.length;
      if (isAllSelected) {
        tempSelectedIndex = [];
      } else {
        tempSelectedIndex = tempData?.map((e, key) => key);
      }
    } else {
      if (tempSelectedIndex?.some((e) => e == index)) {
        tempSelectedIndex = tempSelectedIndex?.filter((e) => e !== index);
      } else {
        tempSelectedIndex.push(index);
      }
    }
    setSelectedListIndex(tempSelectedIndex);
    if (typeof selectable?.onSelectHandler === "function") {
      const values = [];
      tempSelectedIndex?.forEach((e) => {
        values?.push(tempData[e]);
      });
      selectable?.onSelectHandler(values);
    }
  };

  const onDragEnd = (result) => {
    const destIndex = result?.destination?.index;
    const srcIndex = result?.source?.index;
    const newItems = Array.from(tempData);
    const [removed] = newItems.splice(srcIndex, 1);
    newItems.splice(destIndex, 0, removed);
    if (typeof draggable?.onDragEnd === "function") {
      draggable?.onDragEnd(
        newItems?.map((e, key) => {
          return {
            priority: key,
            data: e,
          };
        }),
      );
    }
    setTempData(newItems);
  };
  const isAllSelected = useMemo(() => {
    return selectedListIndex?.length === tempData?.length;
  }, [selectedListIndex, tempData]);

  if (!loading?.isLoading && tempData?.length < 1) {
    return <div className="text-center w-full bg-blue-50 p-1 ">No data</div>;
  }

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Droppable droppableId="droppable">
        {(provided) => (
          <>
            <table
              {...provided?.droppableProps}
              ref={provided?.innerRef}
              className={`table_container ${containerStyle || "text-[14px]"}`}
            >
              <thead className={"table_head"}>
                <tr className="">
                  {selectable?.isSelectable && !loading?.isLoading && (
                    <th
                      className={``}
                      onClick={() => onSelectRowHandler(null, true)}
                    >
                      {isAllSelected ? (
                        <SelectedIcon />
                      ) : selectedListIndex?.length > 0 ? (
                        <NotAllSelectedIcon />
                      ) : (
                        <UnSelectedIcon />
                      )}
                    </th>
                  )}
                  {column
                    ?.filter((e) => e)
                    .map((e, index) => {
                      const shouldSort = e?.sort?.dataIndex;
                      return (
                        <th
                          style={{
                            backgroundColor: e?.tableHeadBackgroundColor,
                          }}
                          onClick={(property) => {
                            property?.stopPropagation();
                            shouldSort && onSortHandler(e?.sort?.dataIndex);
                          }}
                          scope="col"
                          className={`px-2 py-2 text-gray-700 ${e?.columnClassNameStyle}`}
                          key={index}
                        >
                          <div
                            className={`flex w-full  ${
                              shouldSort && "cursor-pointer  hover:opacity-80"
                            }`}
                          >
                            {e?.title}
                            {shouldSort && (
                              <SortIcon className={"text-[22px]"} />
                            )}
                          </div>
                        </th>
                      );
                    })}
                </tr>
              </thead>
              <tbody>
                {loading?.isLoading
                  ? Array.apply(0, new Array(loading?.loadingRow || 8)).map(
                      (e: any, key: number) => {
                        return (
                          <TableRow
                            isSelectable={selectable?.isSelectable}
                            key={key}
                            index={key}
                            column={column}
                            isLoading={true}
                          />
                        );
                      },
                    )
                  : tempData?.map((item, key) => (
                      <Draggable
                        isDragDisabled={!draggable?.isDraggable}
                        key={key}
                        draggableId={String(key)}
                        index={key}
                      >
                        {(provided, snapshot) => (
                          <TableRow
                            isSelectable={selectable?.isSelectable}
                            key={key}
                            index={key}
                            column={column}
                            isLoading={false}
                            item={item}
                            onRowClickHandler={onRowClickHandler}
                            provided={provided}
                            snapshot={snapshot}
                            onSelectHandler={onSelectRowHandler}
                            isSelected={selectedListIndex?.some(
                              (e) => e === key,
                            )}
                          />
                        )}
                      </Draggable>
                    ))}
              </tbody>
              {footer?.length > 0 && (
                <tfoot>
                  <tr
                    className={
                      " border-b text-left cursor-pointer w-full bg-gray-200"
                    }
                  >
                    {column
                      ?.filter((e) => e)
                      ?.map((val, index) => {
                        const footerContent = footer?.find(
                          (e) => e?.column_index === index + 1,
                        );
                        if (footerContent) {
                          return (
                            <td className={"p-2"} key={index}>
                              {footerContent.render(dataSource)}
                            </td>
                          );
                        }
                        return <td key={index}></td>;
                      })}
                  </tr>
                </tfoot>
              )}
            </table>
            {havePagination && (
              <PaginationComponent
                currentPage={current_page}
                setCurrentPage={setCurrentPageHandler}
                totalDocs={dataSource?.length}
                pageLimit={pageLimit}
              />
            )}
          </>
        )}
      </Droppable>
    </DragDropContext>
  );
};

export default TableComponent;

export const TableRow = ({
  index,
  column,
  isLoading,
  item,
  snapshot,
  provided,
  onRowClickHandler,
  isSelectable,
  isSelected,
  onSelectHandler,
}: TableRowInterface) => {
  const isDragging = snapshot?.isDragging;
  const SelectedIcon = getIconHelper(IconTypeEnum.SELECTED);
  const UnSelectedIcon = getIconHelper(IconTypeEnum.UN_SELECTED);
  return (
    <tr
      ref={provided?.innerRef}
      {...provided?.draggableProps}
      {...provided?.dragHandleProps}
      key={index}
      className={`table_row  ${isDragging && "opacity-50"}`}
      onClick={() =>
        typeof onRowClickHandler === "function" &&
        onRowClickHandler(index, item)
      }
    >
      {isSelectable && (
        <td
          onClick={(property) => {
            property?.stopPropagation();
            onSelectHandler(index);
          }}
        >
          {isSelected ? <SelectedIcon /> : <UnSelectedIcon />}
        </td>
      )}
      {column
        ?.filter((e) => e)
        .map((e, key) => (
          <td className={`px-2 py-3 ${e?.columnClassNameStyle}`} key={key}>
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
