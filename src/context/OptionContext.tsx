import React, { createContext, useCallback, useMemo, useState } from "react";
import { IOptionContext } from "./context.interface";
import { Api } from "services";
import { ApiUrl } from "constant";
import { CouponStatusEnum, DeliveryLocationTypeEnum } from "interfaces";

export const OptionContext = createContext<IOptionContext>({
  optionObject: {
    deliveryTypeObject: {},
    badgeObject: {},
    vendorObject: {},
    commodityObject: {},
    couponObject: {},
    restrictedGroupObject: {},
    deliveryLocationObject: {},
  },
  options: {
    badges: [],
    vendors: [],
    deliveryTypes: [],
    commodity: [],
    coupons: [],
    deliveryPartner: [],
    carriers: [],
    restrictedGroups: [],
    deliveryLocations: [],
  },
  handlers: {
    async getDeliveryPartnerOptions() {},
    async getCouponOptions() {},
    async getDeliveryTypeOptions() {},
    async getBadgeOptions() {},
    async getVendorOptions() {},
    async getCommodityOptions() {},
    async getCarrierOptions() {},
    async getRestrictedGroupOptions() {},
    async getDeliveryLocationOptions() {},
  },
});

export default function OptionContextProvider({ children }) {
  const [deliveryPartner, setDeliveryPartner] = useState([]);
  const [badges, setBadge] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [deliveryTypes, setDeliveryTypes] = useState([]);
  const [commodity, setCommodity] = useState([]);
  const [coupons, setCoupons] = useState([]);
  const [carriers, setCarriers] = useState([]);
  const [couponObject, setCouponObject] = useState({});
  const [commodityObject, setCommodityObject] = useState({});
  const [badgeObject, setBadgeObject] = useState({});
  const [vendorObject, setVendorObject] = useState({});
  const [deliveryTypeObject, setDeliveryTypeObject] = useState({});
  const [restrictedGroups, setRestrictedGroups] = useState([]);
  const [restrictedGroupObject, setRestrictedGroupObject] = useState({});
  const [deliveryLocations, setDeliveryLocations] = useState([]);
  const [deliveryLocationObject, setDeliveryLocationObject] = useState({});

  const { getApi } = useMemo(() => Api(), []);
  const getDeliveryLocationOptions = useCallback(
    async (filters?: {
      toggleStatus?: "on" | "off";
      nodeType?: DeliveryLocationTypeEnum;
      includeIDs?: string[];
    }) => {
      try {
        const params = new URLSearchParams();
        if (filters?.toggleStatus) {
          params.set("toggleStatus", filters.toggleStatus);
        }
        if (filters?.nodeType) {
          params.set("nodeType", filters.nodeType);
        }
        const queryString = params.toString();
        const res = await getApi(
          queryString
            ? `${ApiUrl.deliveryLocation.get_lists}?${queryString}`
            : ApiUrl.deliveryLocation.get_lists
        );
        const lists = res?.data || [];
        const includeIDs = [...new Set((filters?.includeIDs || []).filter(Boolean))];
        const missingIDs = includeIDs.filter(
          (id) => !lists.some((location) => location?._id === id)
        );
        const includedLocations = await Promise.all(
          missingIDs.map(async (id) => {
            try {
              const detailRes = await getApi(ApiUrl.deliveryLocation.get_details(id));
              return detailRes?.data || null;
            } catch (err) {
              return null;
            }
          })
        );
        const mergedLists = [...lists, ...includedLocations.filter(Boolean)];
        setDeliveryLocations(mergedLists);

        const object = {};
        mergedLists?.forEach((e) => {
          object[e?._id] = e;
        });
        setDeliveryLocationObject(object);
      } catch (err) {
      } finally {
      }
    },
    [getApi]
  );

  const getCouponOptions = useCallback(
    async (filters?: {
      activityID?: string;
      toggleStatus?: "on" | "off";
      page?: number;
      pageSize?: number;
      status?: CouponStatusEnum;
    }) => {
      try {
        const res = filters?.activityID
          ? await getApi(ApiUrl.coupon.get_eligible_lists(filters.activityID))
          : await (async () => {
              const params = new URLSearchParams();
              if (filters?.toggleStatus) {
                params.set("toggleStatus", filters.toggleStatus);
              }
              if (filters?.page) {
                params.set("page", String(filters.page));
              }
              if (filters?.pageSize) {
                params.set("pageSize", String(filters.pageSize));
              }
              if (filters?.status) {
                params.set("status", filters.status);
              }
              const queryString = params.toString();
              return getApi(
                queryString ? `${ApiUrl.coupon.get_lists}?${queryString}` : ApiUrl.coupon.get_lists
              );
            })();
        const lists = res?.data?.docs || res?.data || [];
        setCoupons(lists);

        const object = {};
        lists?.forEach((e) => {
          object[e?._id] = e;
        });
        setCouponObject(object);
      } catch (err) {
      } finally {
      }
    },
    [getApi]
  );

  // Handlers
  const handlers = {
    async getDeliveryPartnerOptions() {
      try {
        const res = await getApi(ApiUrl.vendor.get_deliveryPartner);
        const lists = res?.data?.docs;
        setDeliveryPartner(lists);
      } catch (err) {
      } finally {
      }
    },
    async getDeliveryTypeOptions() {
      try {
        const res = await getApi(ApiUrl.deliveryType.get_fitLists);
        const lists = res?.data?.docs;
        setDeliveryTypes(lists);

        const object = {};
        lists?.forEach((e) => {
          object[e?._id] = e;
        });
        setDeliveryTypeObject(object);
      } catch (err) {
      } finally {
      }
    },
    async getBadgeOptions() {
      try {
        const res = await getApi(ApiUrl.badge.get_lists);
        const lists = res?.data?.docs;
        setBadge(lists);

        const object = {};
        lists?.forEach((e) => {
          object[e?._id] = e;
        });
        setBadgeObject(object);
      } catch (err) {
      } finally {
      }
    },
    getCouponOptions,
    async getVendorOptions() {
      try {
        const res = await getApi(ApiUrl.vendor.get_lists);
        const lists = res?.data?.docs;
        setVendors(lists);

        const object = {};
        lists?.forEach((e) => {
          object[e?._id] = e;
        });
        setVendorObject(object);
      } catch (err) {
      } finally {
      }
    },
    async getCommodityOptions() {
      try {
        const res = await getApi(ApiUrl.commodity.get_lists);
        const lists = res?.data?.docs;
        setCommodity(lists);

        const object = {};
        lists?.forEach((e) => {
          object[e?._id] = e;
        });
        setCommodityObject(object);
      } catch (err) {
      } finally {
      }
    },
    async getCarrierOptions() {
      try {
        const res = await getApi(ApiUrl.carrier.get_lists);
        const lists = res?.data?.docs;
        setCarriers(lists);
      } catch (err) {
      } finally {
      }
    },
    async getRestrictedGroupOptions() {
      try {
        const res = await getApi(`${ApiUrl.restrictedGroup.get_lists}?toggleStatus=on`);
        const lists = (res?.data?.docs || res?.data || [])?.filter((group) => group?.isActive);
        setRestrictedGroups(lists);

        const object = {};
        lists?.forEach((e) => {
          object[e?._id] = e;
        });
        setRestrictedGroupObject(object);
      } catch (err) {
      } finally {
      }
    },
    getDeliveryLocationOptions,
  };

  return (
    <OptionContext.Provider
      value={{
        optionObject: {
          badgeObject,
          vendorObject,
          deliveryTypeObject,
          commodityObject,
          couponObject,
          restrictedGroupObject,
          deliveryLocationObject,
        },
        options: {
          badges,
          vendors,
          deliveryTypes,
          commodity,
          coupons,
          deliveryPartner,
          carriers,
          restrictedGroups,
          deliveryLocations,
        },
        handlers,
      }}
    >
      {children}
    </OptionContext.Provider>
  );
}
