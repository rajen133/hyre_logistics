import React, { JSX } from "react";
import { DraggableProvided, DraggableStateSnapshot } from "react-beautiful-dnd";
import { BusinessPermissionEnum, EventTypeEnum, RoleTypeEnum } from "../module";
import { FormikHelpers } from "formik";
import { DecodeDayValue } from "utils";
import { DateFilterTypeEnum } from "./enum.interface";
import moment from "moment";

export interface NavLinkInterface {
  icon?: React.ElementType;
  name: string;
  path?: string;
  id?: string;
  business_permission_slug?: BusinessPermissionEnum | BusinessPermissionEnum[];
  only_for?: RoleTypeEnum | RoleTypeEnum[];
  also_for?: RoleTypeEnum | RoleTypeEnum[];
  children?: NavLinkInterface[];
}

export interface BreadcrumbInterface {
  name?: string;
  path?: string;
}

export interface HandlerCallbackInterface {
  onSuccess(payload?: any): Promise<any> | any;
  onError?(error?: any): Promise<any> | any;
}

export interface TableColumnInterface<dataType> {
  title?: string | JSX.Element;
  sort?: {
    dataIndex: any;
  };
  tableHeadBackgroundColor?: string;
  columnClassNameStyle?: string;
  render(renderData: dataType, key?: number): React.JSX.Element;
}

export interface FooterInterface<dataType> {
  column_index: number; // column index
  render(renderData: dataType[]): React.JSX.Element;
}
// columns 5: 1,4,5

export interface TableInterface {
  column: TableColumnInterface<any>[];
  footer?: FooterInterface<any>[];
  dataSource: any[];
  draggable?: {
    isDraggable?: boolean;
    onDragEnd?(value: { priority: number; data: any }[]): any;
  };
  selectable?: {
    isSelectable?: boolean;
    onSelectHandler?(values?: any[]): any;
  };
  loading?: {
    isLoading: boolean;
    loadingRow?: number;
  };
  onRowClickHandler?(key?: number, data?: any): any;
  containerStyle?: string;
  havePagination?: boolean;
}

export interface TableRowInterface {
  index?: number;
  column: TableColumnInterface<any>[];
  isLoading?: boolean;
  item?: any;
  provided?: DraggableProvided;
  snapshot?: DraggableStateSnapshot;
  onRowClickHandler?(key?: number, data?: any): any;
  isSelectable?: boolean;
  isSelected?: boolean;
  onSelectHandler?(index: number): any;
}

export interface SelectOptionInterface {
  label: string;
  value?: number | string;
}

export interface FormStepperInterface {
  name: string;
  placeholder?: string;
  step?: any;
  formValues: {
    [key: string]: any;
  };
}

export interface DateEventRangeInterface {
  date: string;
  haveEvent: boolean;
  day: string;
  title?: string;
  event_type?: EventTypeEnum;
}
export interface ModuleDataContextInterface<t> {
  isLoading?: boolean;
  isDetailsLoading?: boolean;
  lists?: t[];
  details?: t;
  handlers?: {
    getListsHandler?(query?: any): Promise<t[]> | any;
    getDetailsHandler?(itemId?: string): any;
    editDetailsHandler?(
      values: any,
      actions?: FormikHelpers<t>,
      callback?: HandlerCallbackInterface,
    ): any;
    setPriorityHandler?(values: any, callback?: HandlerCallbackInterface): any;
    deleteHandler?(itemID: string, callback?: HandlerCallbackInterface): any;
  };
}

export function getFromToDateHandler(type: DateFilterTypeEnum) {
  switch (type) {
    case DateFilterTypeEnum.LAST_7_DAYS:
      return {
        from: moment(
          new Date(new Date().setDate(new Date().getDate() - 6)).toDateString(),
        ).format("YYYY-MM-DD"),
        to: moment(new Date().toDateString()).format("YYYY-MM-DD"),
      };
    case DateFilterTypeEnum.THIS_MONTH:
      return {
        from: moment(new Date(new Date().setDate(0))).format("YYYY-MM-DD"),
        to: moment(new Date().toDateString()).format("YYYY-MM-DD"),
      };
    case DateFilterTypeEnum.LAST_MONTH:
      return {
        from: moment(
          new Date(new Date().setMonth(new Date().getMonth() - 1)),
        ).format("YYYY-MM-DD"),
        to: moment(new Date(new Date().setDate(0))).format("YYYY-MM-DD"),
      };
    case DateFilterTypeEnum.THIS_YEAR:
      return {
        from: moment(new Date(new Date().setMonth(0))).format("YYYY-MM-DD"),
        to: moment().format("YYYY-MM-DD"),
      };
    default:
      return {
        from: "",
        to: "",
      };
  }
}
