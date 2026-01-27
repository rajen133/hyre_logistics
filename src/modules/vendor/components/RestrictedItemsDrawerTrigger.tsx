import React, { useEffect, useMemo, useState } from "react";
import { MyButton } from "components";
import { AppIconType, IRestrictedGroup, IRestrictedItem } from "interfaces";
import { ApiUrl } from "constant";
import { Api } from "services";
import { RestrictedItemsDrawer } from "modules/order/components";

type RestrictedGroupSummary = {
  groupId?: string;
  groupName: string;
  groupDescription?: string;
  items: IRestrictedItem[];
};

type RestrictedItemsResponse = {
  docs?: IRestrictedItem[];
  data?: IRestrictedItem[];
  items?: IRestrictedItem[];
  restrictedItems?: IRestrictedItem[];
  group?: IRestrictedGroup;
  restrictedGroup?: IRestrictedGroup;
  groupDetails?: IRestrictedGroup;
};

type RestrictedItemsDrawerTriggerProps = {
  groupIds?: string[];
  groupObject?: Record<string, IRestrictedGroup>;
  disabled?: boolean;
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const getRestrictedItems = (payload: unknown): IRestrictedItem[] => {
  if (Array.isArray(payload)) {
    return payload as IRestrictedItem[];
  }
  if (!isRecord(payload)) return [];
  const typed = payload as RestrictedItemsResponse;
  const list = typed.docs ?? typed.data ?? typed.items ?? typed.restrictedItems ?? [];
  return Array.isArray(list) ? (list as IRestrictedItem[]) : [];
};

const getRestrictedGroupMeta = (payload: unknown): IRestrictedGroup | undefined => {
  if (!isRecord(payload)) return undefined;
  const typed = payload as RestrictedItemsResponse;
  const group = typed.group ?? typed.restrictedGroup ?? typed.groupDetails;
  return (group as IRestrictedGroup | undefined) ?? undefined;
};

const normalizeRestrictedItemsResponse = (
  groupId: string,
  groupMeta: IRestrictedGroup | undefined,
  data: unknown
): RestrictedGroupSummary => {
  const rawItems = getRestrictedItems(data);
  const group = getRestrictedGroupMeta(data) ?? groupMeta;
  return {
    groupId,
    groupName: group?.name || groupMeta?.name || "Restricted Items",
    groupDescription: group?.description || groupMeta?.description,
    items: rawItems,
  };
};

const RestrictedItemsDrawerTrigger = ({
  groupIds = [],
  groupObject,
  disabled,
}: RestrictedItemsDrawerTriggerProps) => {
  const { getApi } = Api();
  const [open, setOpen] = useState(false);
  const [restrictedGroups, setRestrictedGroups] = useState<RestrictedGroupSummary[]>([]);
  const groupIdsKey = useMemo(() => (groupIds || []).filter(Boolean).join("|"), [groupIds]);
  const hasGroups = groupIds?.length > 0;

  useEffect(() => {
    if (!open) return;
    const safeGroupIds = (groupIds || []).filter(Boolean);
    if (!safeGroupIds.length) {
      setRestrictedGroups([]);
      return;
    }
    let isActive = true;
    const fetchItems = async () => {
      const results = await Promise.all(
        safeGroupIds.map(async (groupId) => {
          try {
            const res = await getApi(ApiUrl.restrictedGroup.get_items(groupId));
            const data = res?.data ?? res;
            return normalizeRestrictedItemsResponse(groupId, groupObject?.[groupId], data);
          } catch (err) {
            return normalizeRestrictedItemsResponse(groupId, groupObject?.[groupId], []);
          }
        })
      );
      if (isActive) {
        setRestrictedGroups(results.filter(Boolean));
      }
    };
    fetchItems();
    return () => {
      isActive = false;
    };
  }, [open, groupIdsKey]);

  return (
    <>
      <MyButton
        size="small"
        variant="outlined"
        title="View restricted items"
        iconType={AppIconType.INFO}
        disabled={!hasGroups || disabled}
        onClick={() => setOpen(true)}
      />
      <RestrictedItemsDrawer
        open={open}
        onClose={() => setOpen(false)}
        restrictedGroups={restrictedGroups}
      />
    </>
  );
};

export default RestrictedItemsDrawerTrigger;
