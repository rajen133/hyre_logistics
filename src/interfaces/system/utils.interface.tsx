import React from "react";
import { DraggableProvided, DraggableStateSnapshot } from "react-beautiful-dnd";
import { BusinessPermissionEnum, RoleTypeEnum, RoomInterface } from "../module";
import { FormikHelpers } from "formik";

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
  onError?(error?: any);
}

export interface TableColumnInterface<dataType> {
  title?: string;
  sort?: {
    dataIndex: any;
  };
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
  column: any[];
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

export interface ModuleDataContextInterface<t> {
  isLoading?: boolean;
  isDetailsLoading?: boolean;
  lists?: t[];
  details?: t;
  handlers?: {
    getListsHandler?(query?: any);
    getDetailsHandler?(itemId?: string);
    editDetailsHandler?(
      values: any,
      actions?: FormikHelpers<t>,
      callback?: HandlerCallbackInterface,
    ): any;
    setPriorityHandler?(values: any, callback?: HandlerCallbackInterface): any;
    deleteHandler?(itemID: string, callback?: HandlerCallbackInterface): any;
  };
}
