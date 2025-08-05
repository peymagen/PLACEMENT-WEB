import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./api";

export const apiEligibleByMarks = createApi({
  reducerPath: "apiEligibleByMarks",
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    getEligibleByMarksById: builder.query({
      query: (id) => `eligible-by-marks/${id}`,
    }),
    getCompanies: builder.query({
      query: ({ limit = 10, offset = 0, search = "" }) => {
        let url = `eligible-by-marks?limit=${limit}&offset=${offset}`;
        if (search) {
          url += `&search=${encodeURIComponent(search)}`;
        }
        return url;
      },
    }),

    createEligibleByMarks: builder.mutation({
      query: (newEligibleByMarks) => ({
        url: "eligible-by-marks",
        method: "POST",
        body: newEligibleByMarks,
      }),
    }),

    updateEligibleByMarks: builder.mutation({
      query: (updatedEligibleByMarksDetail) => ({
        url: `eligible-by-marks/${updatedEligibleByMarksDetail.id}`,
        method: "PUT",
        body: updatedEligibleByMarksDetail,
      }),
    }),

    patchEligibleByMarks: builder.mutation({
      query: ({ updatedEligibleByMarksDetail, id }) => ({
        url: `eligible-by-marks/${id}`,
        method: "PATCH",
        body: updatedEligibleByMarksDetail,
      }),
    }),

    deleteEligibleByMarks: builder.mutation({
      query: (id) => ({
        url: `eligible-by-marks/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetEligibleByMarksByIdQuery,
  useGetCompaniesQuery,
  useCreateEligibleByMarksMutation,
  useUpdateEligibleByMarksMutation,
  usePatchEligibleByMarksMutation,
  useDeleteEligibleByMarksMutation,
} = apiEligibleByMarks;
