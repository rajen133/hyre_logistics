export const PageLinks = {
  deliveryType: {
    list: "/delivery-type",
    create: "/delivery-type/create",
    edit: (id: string) => `/delivery-type/edit/${id}`,
  },
  parcel: {
    list: "/parcel",
  },
  dashboard: {
    list: "/admin",
  },
  kyc: {
    list: "/kyc",
  },
  wallet: {
    list: "/wallet",
  },
  auth: {
    login: "/",
    loginOtpVerification: `/login/otp`,
  },
};
