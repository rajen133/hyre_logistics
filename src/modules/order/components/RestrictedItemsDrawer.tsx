import React, { useMemo } from "react";
import { Drawer, List } from "antd";
import VirtualList from "rc-virtual-list";
import { AppIconType, IRestrictedItem } from "interfaces";
import { EmptyMessageComponent, ViewFile } from "components";
import { getIconsHandler } from "utils";

type RestrictedGroup = {
  groupId?: string;
  groupName: string;
  groupDescription?: string;
  items: IRestrictedItem[];
};

type RestrictedItemsDrawerProps = {
  open: boolean;
  onClose: () => void;
  restrictedGroups: RestrictedGroup[];
};

const RestrictedItemsDrawer = ({
  open,
  onClose,
  restrictedGroups,
}: RestrictedItemsDrawerProps) => {
  const InfoIcon = getIconsHandler(AppIconType.INFO);
  const restrictedItems = useMemo(() => {
    const allItems = restrictedGroups.flatMap((group) =>
      Array.isArray(group?.items) ? group.items : []
    );
    const uniqueItems = new Map<string, IRestrictedItem>();
    allItems.forEach((item) => {
      if (!item) return;
      const key = item?._id || item?.name || `${item?.name}-${item?.description}`;
      if (!uniqueItems.has(key)) {
        uniqueItems.set(key, item);
      }
    });
    return Array.from(uniqueItems.values());
  }, [restrictedGroups]);

  return (
    <Drawer open={open} width={600} title={"Restricted items"} onClose={onClose}>
      <div className="flex flex-col gap-4">
        <div className="rounded-xl border border-ash-100 bg-ash-50/40 p-4 text-sm text-gray-600">
          <div className="font-semibold text-gray-700">
            The items listed here are strictly prohibited for this courier rate.
          </div>
          <div className="mt-2 text-xs text-gray-500">
            This list is not exhaustive. Additional items may be restricted based on national laws,
            international regulations, airline rules, customs requirements, or courier policies.
            Final acceptance depends on the carrier and applicable legal review.
          </div>
        </div>
        {restrictedItems?.length ? (
          <div className="flex flex-col gap-3 max-h-[70vh] overflow-y-auto">
            <List>
              {
                (restrictedItems.length > 20 ? (
                  <VirtualList
                    data={restrictedItems}
                    height={360}
                    itemHeight={68}
                    itemKey={(item: IRestrictedItem) => item?._id || item?.name}
                  >
                    {(item) => (
                      <List.Item key={item?._id || item?.name}>
                        <div className="flex items-start gap-3">
                          {item?.imageFileName ? (
                            <div className="h-10 w-10 flex-shrink-0 overflow-hidden rounded-xl">
                              <ViewFile
                                canPreview={false}
                                name={[item?.imageFileName]}
                                className={"h-full w-full object-cover"}
                              />
                            </div>
                          ) : (
                            <div className="h-10 w-10 rounded-xl bg-brandSecondary/10 text-brandSecondary flex items-center justify-center flex-shrink-0">
                              <InfoIcon className="text-sm" />
                            </div>
                          )}
                          <div className="flex flex-col">
                            <div className="text-sm font-semibold text-gray-800">
                              {item?.name}
                            </div>
                            <div
                              className="text-xs text-gray-500"
                              style={{
                                display: "-webkit-box",
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: "vertical",
                                overflow: "hidden",
                              }}
                            >
                              {item?.description || "No description"}
                            </div>
                          </div>
                        </div>
                      </List.Item>
                    )}
                  </VirtualList>
                ) : (
                  restrictedItems.map((item) => (
                    <List.Item key={item?._id || item?.name}>
                      <div className="flex items-start gap-3">
                        {item?.imageFileName ? (
                          <div className="h-10 w-10 flex-shrink-0 overflow-hidden rounded-xl">
                            <ViewFile
                              canPreview={false}
                              name={[item?.imageFileName]}
                              className={"h-full w-full object-cover"}
                            />
                          </div>
                        ) : (
                          <div className="h-10 w-10 rounded-xl bg-brandSecondary/10 text-brandSecondary flex items-center justify-center flex-shrink-0">
                            <InfoIcon className="text-sm" />
                          </div>
                        )}
                        <div className="flex flex-col">
                          <div className="text-sm font-semibold text-gray-800">{item?.name}</div>
                          <div
                            className="text-xs text-gray-500"
                            style={{
                              display: "-webkit-box",
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: "vertical",
                              overflow: "hidden",
                            }}
                          >
                            {item?.description || "No description"}
                          </div>
                        </div>
                      </div>
                    </List.Item>
                  ))
                )) as React.ReactNode
              }
            </List>
          </div>
        ) : (
          <EmptyMessageComponent message={"No restricted items listed"} />
        )}
      </div>
    </Drawer>
  );
};

export default RestrictedItemsDrawer;
