import { baseApi } from "../../api/baseApi";

const adminApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    adminProfile: builder.query({
      query: () => {
        return {
          url: "user/my-profile",
          method: "GET",
        }
      },
      providesTags: ['user'],
    }),
    adminProfileUpdate: builder.mutation({
      query: (body) => {
        console.log({ body });
        return {
          url: "user/update",
          method: "POST",
          body
        }
      },
      invalidatesTags: ["user"],
    }),
    totalUser: builder.query({
      query: (args) => {
        const params = new URLSearchParams();
        if (args) {
          args.forEach((item) => {
            params.append(item.name, item.value);
          });
        }
        return {
          url: "user/all-user",
          method: "GET",
          params
        }

      },
      providesTags: ['user'],
    }),
  }),
});

export const {
  useTotalUserQuery,
  useAdminProfileQuery,
  useAdminProfileUpdateMutation

} = adminApi;
