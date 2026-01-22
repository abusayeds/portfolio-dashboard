import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { BASE_URL } from "../../../baseUrl";

const baseQuery = fetchBaseQuery({
  baseUrl: `${BASE_URL}/api/v1/`,
  credentials: "include",
  prepareHeaders: (headers, { getState }) => {
    const token = (getState()).UserDetails?.token;
    if (token) {
      headers.set("authorization", `Bearer ${token}`);
    } else {
      const localToken = localStorage.getItem("forgotToken");
      if (localToken) {
        headers.set("authorization", `Bearer ${localToken}`);
      }
    }
    return headers;
  },
});
export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: baseQuery,
  endpoints: () => ({}),
  tagTypes: ["user"],
});
