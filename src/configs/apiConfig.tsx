const config = {
  development: {
    default: "http://45.115.219.39/admin/api/v1",
  },

  production: {
    default: import.meta.env.VITE_API_URL,
  },
};

export default import.meta.env.NODE_ENV === "production"
  ? config["production"]
  : config["development"];
