export interface InventoryVendorInterface {
  id: string;
  name: string;
  address: string;
  email: string;
  contact_no: string;
  contact_person: string;
  pan: "";
  vat: "";
}
export interface InventoryProductInterface {
  id: string;
  name: string;
  sku: string;
  price: number;
  image: {
    cover: string;
  };
  stocked_qty: number;
  unit: string;
  description: "";
}

export enum PurchaseOrderStatusEnum {
  PENDING = "pending",
  APPROVED = "approved",
  RECEIVED = "received",
  DECLINED = "declined",
}

export interface PurchaseOrderProductInterface {
  product_id: string;
  price: number;
  price_per_unit: number;
  quantity: number;
}
export interface PurchaseOrderInterface {
  id: string;
  vendor_id: string;
  status?: PurchaseOrderStatusEnum;

  purchase_order: PurchaseOrderProductInterface[];

  description?: string;

  approved_by: string;
  approved_at: string;
  created_at: string;
  updated_at: string;
  deleted_at: string;
  deleted_by: string;
  added_by: string;
  audit: {
    added_on: string;
    id: string;
    name: string;
    type: string;
  }[];
}

export interface ProductRequestInterface {
  id: string;
  user_id: string;
  status?: PurchaseOrderStatusEnum;
  is_billable: boolean;
  instant_billing: boolean;
  products: PurchaseOrderProductInterface[]; // used on creating
  product_request: PurchaseOrderProductInterface[]; // used on list api
  description: string;

  approved_by: string;
  approved_at: string;
  created_at: string;
  updated_at: string;
  deleted_at: string;
  deleted_by: string;
  added_by: string;
  audit: {
    added_on: string;
    id: string;
    name: string;
    type: string;
  }[];
}

export interface InventoryReportApiInterface {
  amount: number;
  balance: number;
  date: string;
  id: string;
  product_id: string;
  quantity: number;
  transaction_type: "out" | "in";
}
export interface InventoryProductStatsApiInterface {
  balance: number;
  in: number;
  opening: number;
  out: number;
  product_id: string;
}

export interface InventoryReportInterface
  extends InventoryProductStatsApiInterface {
  product: InventoryProductInterface;
  stockOut: InventoryReportApiInterface[];
  stockIn: InventoryReportApiInterface[];
}

export interface InventorySalesReportInterface {
  // product details
  product_id: string;
  price: number;
  price_per_unit: number;
  quantity: number;

  user_id: string;
  status?: PurchaseOrderStatusEnum;
  is_billable: boolean;
  instant_billing: boolean;

  // Meta data
  approved_by: string;
  approved_at: string;
  created_at: string;
  updated_at: string;
  deleted_at: string;
  deleted_by: string;
  added_by: string;
}
