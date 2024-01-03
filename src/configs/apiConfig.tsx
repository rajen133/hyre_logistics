const config = {
  development: {
    default: "https://beta.gscaps.com",
  },

  production: {
    default: import.meta.env.VITE_API_URL,
  },
};

export default import.meta.env.NODE_ENV === "production"
  ? config["production"]
  : config["development"];
