import { baseApi } from "../../api/baseApi";

const authenticationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (data) => {
        return {
          url: "user/login",
          method: "POST",
          body: data,
        };
      },
    }),
    signup: builder.mutation({
      query: (data) => {
        return {
          url: "auth/signup",
          method: "POST",
          body: data,
        };
      },
      // invalidatesTags: [""],
    }),


  }),
});

export const {
  useSignupMutation,
  useLoginMutation,



} = authenticationApi;
