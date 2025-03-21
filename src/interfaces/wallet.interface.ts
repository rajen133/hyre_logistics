import { IAuditMetadata } from "./utils.interface";
import { ServiceEnum } from "./coupon.interface";

export enum WalletTypeEnum {
  CUSTOMER = "customer",
  VENDOR = "vendor",
}
export enum TransactionTypeEnum {
  DR = "DR",
  CR = "CR",
}
export enum LoadWalletServiceProvider {
  "ESEWA" = "ESEWA",
}

export enum PaymentThrough {
  "ESEWA" = "ESEWA",
  "HYRE_WALLET" = "HYRE_WALLET",
}
export enum TransactionCategoryEnum {
  SETTLEMENT = "SETTLEMENT",
  WALLET_LOAD_ESEWA = "WALLET_LOAD_ESEWA",
  WALLET_LOAD_KHALTI = "WALLET_LOAD_KHALTI",
  REFER_EARN = "REFER_EARN",
  REFUND = "REFUND",
  CARGO_FREIGHT_CHARGE = "CARGO_FREIGHT_CHARGE",
  CARGO_FINE = "CARGO_FINE",
}
export enum PaymentSourceEnum {
  WALLET = "WALLET",
  CASH = "CASH",
}
export interface IWallet extends IAuditMetadata {
  _id: string;
  ownerType: WalletTypeEnum;
  owner: string;
  availableBalance: number;
  unsettledBalance: number;
  lastBalanceAdded: number;
  lastBalanceAddedAt: Date;
}

export enum GeneralStatusEnum {
  PENDING = "PENDING",
  DONE = "DONE",
  CANCELLED = "CANCELLED",
  AMBIGUOUS = "AMBIGUOUS",
}

export enum TransactionSettlementEnum {
  SETTLED = "SETTLED",
  UNSETTLED = "UNSETTLED",
}
export interface ITransaction extends IAuditMetadata {
  _id: string;
  uuid: string;
  paymentSource?: PaymentSourceEnum;
  transactionID: string;
  prefixCode: string;
  serialNumber: number;
  ownerType: WalletTypeEnum;
  owner: string;
  secondParty?: string;
  transactionType: TransactionTypeEnum;

  transactionCategory: TransactionCategoryEnum;
  activity?: string;
  amount: number;
  atm: {
    mainBalance: number;
  }; // at the moment
  description?: string;
  remarks?: string;
  service: ServiceEnum;
  transactionStatus: GeneralStatusEnum;
  settlementStatus: TransactionSettlementEnum;
}
