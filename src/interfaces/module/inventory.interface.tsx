export interface InventoryVendorInterface {
  id: string;
  name: string;
  address: string;
  email: string;
  contact_no: string;
  contact_person: string;
}
export interface InventoryProductInterface {
  id: string;
  name: string;
  sku: string;
  price: number;
  stocked_qty: number;
}

export enum PurchaseOrderStatusEnum {
  PENDING = "pending",
  APPROVED = "approved",
  DECLINED = "declined",
}
export interface PurchaseOrderInterface {
  id: string;
  vendor_id: string;
  product_id: string;
  price: number;
  price_per_unit: number;
  qty: number;
  status?: PurchaseOrderStatusEnum;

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
export interface ProductRequestInterface {
  id: string;
  user_id: string;
  product_id: string;
  qty: number;
  status?: PurchaseOrderStatusEnum;
  price: number;
  price_per_unit: number;
  total_amount: number;
  is_billable: boolean;
  instant_billing: boolean;
}
