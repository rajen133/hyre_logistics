const ApiConfig = {
  development: {
    default: "https://hyre.evolv.world",
  },
  production: {
    default: import.meta.env.VITE_API_URL as string,
  },
};

export const BASE_URL =
  import.meta.env.VITE_ENV === "development"
    ? ApiConfig.development.default
    : ApiConfig.production.default;
