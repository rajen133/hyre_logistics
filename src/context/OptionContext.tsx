import React, { createContext, useState } from "react";
import { IOptionContext } from "./context.interface";
import { Api } from "services";
import { ApiUrl } from "constant";

export const OptionContext = createContext<IOptionContext>({
  optionObject: {
    deliveryTypeObject: {},
    badgeObject: {},
    vendorObject: {},
  },
  options: {
    badges: [],
    vendors: [],
    deliveryTypes: [],
  },
  handlers: {
    async getDeliveryTypeOptions() {},
    async getBadgeOptions() {},
    async getVendorOptions() {},
  },
});

export default function OptionContextProvider({ children }) {
  const [badges, setBadge] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [deliveryTypes, setDeliveryTypes] = useState([]);
  const [badgeObject, setBadgeObject] = useState({});
  const [vendorObject, setVendorObject] = useState({});
  const [deliveryTypeObject, setDeliveryTypeObject] = useState({});

  const { getApi } = Api();
  // Handlers
  const handlers = {
    async getDeliveryTypeOptions() {
      try {
        const res = await getApi(ApiUrl.deliveryType.get_lists);
        const lists = res?.data?.docs;
        setDeliveryTypes(lists);

        let object = {};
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

        let object = {};
        lists?.forEach((e) => {
          object[e?._id] = e;
        });
        setBadgeObject(object);
      } catch (err) {
      } finally {
      }
    },
    async getVendorOptions() {
      try {
        const res = await getApi(ApiUrl.vendor.get_lists);
        const lists = res?.data?.docs;
        setVendors(lists);

        let object = {};
        lists?.forEach((e) => {
          object[e?._id] = e;
        });
        setVendorObject(object);
      } catch (err) {
      } finally {
      }
    },
  };

  return (
    <OptionContext.Provider
      value={{
        optionObject: { badgeObject, vendorObject, deliveryTypeObject },
        options: { badges, vendors, deliveryTypes },
        handlers,
      }}
    >
      {children}
    </OptionContext.Provider>
  );
}
