import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./api";

export const apiHr = createApi({
  reducerPath: "apiHr",
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    getHrById: builder.query({
      query: (id) => `hr/${id}`,
    }),
    getCompanies: builder.query({
      query: ({ limit = 10, offset = 0, search = "" }) => {
        let url = `hr?limit=${limit}&offset=${offset}`;
        if (search) {
          url += `&search=${encodeURIComponent(search)}`;
        }
        return url;
      },
    }),

    createHr: builder.mutation({
      query: (newHr) => ({
        url: "hr",
        method: "POST",
        body: newHr,
      }),
    }),

    updateHr: builder.mutation({
      query: ({ updatedHrDetail, id }) => ({
        url: `hr/${id}`,
        method: "PUT",
        body: updatedHrDetail,
      }),
    }),

    patchHr: builder.mutation({
      query: ({ updatedHrDetail, id }) => ({
        url: `hr/${id}`,
        method: "PATCH",
        body: updatedHrDetail,
      }),
    }),

    deleteHr: builder.mutation({
      query: (id) => ({
        url: `hr/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetHrByIdQuery,
  useGetCompaniesQuery,
  useCreateHrMutation,
  useUpdateHrMutation,
  usePatchHrMutation,
  useDeleteHrMutation,
} = apiHr;
