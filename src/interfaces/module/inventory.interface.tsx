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
export interface InventoryPurchaseOrderInterface {
  id: string;
  vendor_id: string;
  product_id: string;
  price: number;
  price_per_unit: number;
  qty: number;
  status?: PurchaseOrderStatusEnum;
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
