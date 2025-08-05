import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./api";

export const apiParent = createApi({
  reducerPath: "apiParent",
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    getParentById: builder.query({
      query: (id) => `parent/${id}`,
    }),
    getCompanies: builder.query({
      query: ({ limit = 10, offset = 0, search = "" }) => {
        let url = `parent?limit=${limit}&offset=${offset}`;
        if (search) {
          url += `&search=${encodeURIComponent(search)}`;
        }
        return url;
      },
    }),

    createParent: builder.mutation({
      query: (newParent) => ({
        url: "parent",
        method: "POST",
        body: newParent,
      }),
    }),

    updateParent: builder.mutation({
      query: ({ updatedParent, id }) => ({
        url: `parent/${id}`,
        method: "PUT",
        body: updatedParent,
      }),
    }),

    patchParent: builder.mutation({
      query: ({ updatedParent, id }) => ({
        url: `parent/${id}`,
        method: "PATCH",
        body: updatedParent,
      }),
    }),

    deleteParent: builder.mutation({
      query: (id) => ({
        url: `parent/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetParentByIdQuery,
  useGetCompaniesQuery,
  useCreateParentMutation,
  useUpdateParentMutation,
  usePatchParentMutation,
  useDeleteParentMutation,
} = apiParent;
