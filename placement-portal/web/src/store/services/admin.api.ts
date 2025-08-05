import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./api";

export const apiAdmin = createApi({
  reducerPath: "apiAdmin",
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    getAdminById: builder.query({
      query: (id) => `admin/${id}`,
    }),
    getCompanies: builder.query({
      query: ({ limit = 10, offset = 0, search = "" }) => {
        let url = `admin?limit=${limit}&offset=${offset}`;
        if (search) {
          url += `&search=${encodeURIComponent(search)}`;
        }
        return url;
      },
    }),

    createAdmin: builder.mutation({
      query: (newAdmin) => ({
        url: "admin",
        method: "POST",
        body: newAdmin,
      }),
    }),

    updateAdmin: builder.mutation({
      query: ({ updatedAdmin, id }) => ({
        url: `admin/${id}`,
        method: "PUT",
        body: updatedAdmin,
      }),
    }),

    updateAdminAccess: builder.mutation({
      query: ({ updatedAdmin, id }) => ({
        url: `user-access/${id}`,
        method: "PATCH",
        body: updatedAdmin,
      }),
    }),

    patchAdmin: builder.mutation({
      query: ({ updatedAdmin, id }) => ({
        url: `admin/${id}`,
        method: "PATCH",
        body: updatedAdmin,
      }),
    }),

    deleteAdmin: builder.mutation({
      query: (id) => ({
        url: `admin/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetAdminByIdQuery,
  useGetCompaniesQuery,
  useCreateAdminMutation,
  useUpdateAdminMutation,
  useUpdateAdminAccessMutation,
  usePatchAdminMutation,
  useDeleteAdminMutation,
} = apiAdmin;
