export default {
  auth: {
    put_requestOTP: "/api/v1/user/request-otp",
    put_validateOTP: "/api/v1/user/validate-otp",
    get_currentProfile: "/api/v1/user/current",
    delete_logout: "/api/v1/user/logout",
  },
  deliveryType: {
    get_lists: "/api/v1/delivery-type/",
    get_details: (id: string) => `/api/v1/delivery-type/detail/${id}`,
    post_save: "/api/v1/delivery-type/",
    put_update: "/api/v1/delivery-type/",
    put_toggleVisibility: (id: string, status: boolean) =>
      `/api/v1/delivery-type/toggle-visibility/${id}/${status}`,
    delete_remove: (id: string) => `/api/v1/delivery-type/delete/${id}`,
  },
  badge: {
    get_lists: "/api/v1/badge/",
    get_details: (id: string) => `/api/v1/badge/detail/${id}`,
    post_save: "/api/v1/badge/",
    put_update: "/api/v1/badge/",
    put_toggleVisibility: (id: string, status: boolean) =>
      `/api/v1/badge/toggle-visibility/${id}/${status}`,
    delete_remove: (id: string) => `/api/v1/badge/delete/${id}`,
  },
  vendor: {
    get_lists: "/api/v1/vendor/",
    get_details: (id: string) => `/api/v1/vendor/detail/${id}`,
    post_save: "/api/v1/vendor/",
    put_update: "/api/v1/vendor/",
    put_toggleVisibility: (id: string, status: boolean) =>
      `/api/v1/vendor/toggle-visibility/${id}/${status}`,
    delete_remove: (id: string) => `/api/v1/vendor/delete/${id}`,
  },
  courierRate: {
    get_lists: (vendor: string) => `/api/v1/courier-rate/${vendor}`,
    get_details: (id: string) => `/api/v1/courier-rate/detail/${id}`,
    post_save: "/api/v1/courier-rate/",
    put_update: "/api/v1/courier-rate/",
    put_toggleVisibility: (id: string, status: boolean) =>
      `/api/v1/courier-rate/toggle-visibility/${id}/${status}`,
    delete_remove: (id: string) => `/api/v1/courier-rate/delete/${id}`,
  },
};
