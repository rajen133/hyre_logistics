import React, { JSX } from "react";
import { DraggableProvided, DraggableStateSnapshot } from "react-beautiful-dnd";
import { BusinessPermissionEnum, EventTypeEnum, RoleTypeEnum } from "../module";
import { FormikHelpers } from "formik";
import { DecodeDayValue } from "utils";

export interface NavLinkInterface {
  icon?: React.ElementType;
  name: string;
  path?: string;
  id?: string;
  business_permission_slug?: BusinessPermissionEnum;
  only_for?: RoleTypeEnum | RoleTypeEnum[];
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
  render(renderData: dataType, key?: number): React.JSX.Element;
}

export interface TableInterface {
  column: TableColumnInterface<any>[];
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
    getListsHandler?(query?: any): any;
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
