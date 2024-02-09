import secrets from "secrets";
const config = {
  development: {
    default: "https://api.gscaps.com",
  },

  production: {
    default: secrets.API_URL,
  },
};

export default secrets.NODE_ENV === "production"
  ? config["production"]
  : config["development"];
