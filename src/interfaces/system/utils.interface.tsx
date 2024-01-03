import React from "react";
import { DraggableProvided, DraggableStateSnapshot } from "react-beautiful-dnd";

export interface NavLinkInterface {
  icon?: React.ElementType;
  name: string;
  path?: string;
  id?: string;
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
    onDragEnd?(value: { priority: number; data: any }[]);
  };
  loading?: {
    isLoading: boolean;
    loadingRow?: number;
  };
}

export interface TableRowInterface {
  index?: number;
  column: any;
  isLoading?: boolean;
  item?: any;
  provided?: DraggableProvided;
  snapshot?: DraggableStateSnapshot;
}

export interface SelectOptionInterface {
  label: string;
  value?: number | string;
}

export interface FormStepperInterface {
  name: string;
  placeholder?: string;
  step: number;
  formValues: {
    [key: string]: any;
  };
}
