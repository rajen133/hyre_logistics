import moment from "moment";

export const PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];
export const COURIER_RATE_EXPIRING_SOON_WINDOW_DAYS = 7;
export const DEFAULT_TIMEZONE = "Asia/Kathmandu";
export const DEFAULT_FROM_DATE = moment().subtract(7, "days").format("YYYY-MM-DD");
export const DEFAULT_TO_DATE = moment().format("YYYY-MM-DD");
export const HYRE_HOME_URL = "https://hyre.com.np/";
