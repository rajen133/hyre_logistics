import { AccessPolicyEnum } from "interfaces/role.interface";
import type { IUser } from "interfaces/user.interface";

export const DEFAULT_ACCESS_DENIED_MESSAGE = "You don't have permission to perform this action.";

export enum AccessBehavior {
  HIDE = "hide",
  DISABLED_ONLY = "disabledOnly",
  CLICK_MESSAGE = "clickMessage",
}

export type AccessPolicy = AccessPolicyEnum;
export const hasAccessPolicy = (
  user: IUser | null | undefined,
  policy?: AccessPolicyEnum | null
) => {
  if (!policy) return true;
  return Boolean(user?.accessPolicies?.[policy]);
};
