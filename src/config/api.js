const rawUrl =
  process.env.REACT_APP_BACKEND_URL ||
  "https://cinetix-api-rcv5.onrender.com/api";
export const API_URL = rawUrl.endsWith("/api") ? rawUrl : `${rawUrl}/api`;
export const SOCKET_URL = (API_URL || "").replace(/\/api\/?$/, "");

