import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./api";

export const apiApplyJob = createApi({
  reducerPath: "apiApplyJob",
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    getApplyJobById: builder.query({
      query: ({ id, limit = 10, offset = 0, search = 0, placed = 0 }) => {
        const url = `job-apply/${id}?limit=${limit}&offset=${offset}&search=${search}&placed=${placed}`;

        return url;
      },
    }),
    getRecentPlaced: builder.query({
      query: ({ limit = 10, offset = 0 }) => {
        return `job-apply/recent-placed?limit=${limit}&offset=${offset}`;
      },
    }),
    getMaxStepByJob: builder.query({
      query: (id) => `job-apply/max-step/${id}`,
    }),
    getCompanies: builder.query({
      query: ({ limit = 10, offset = 0, search = "" }) => {
        let url = `job-apply?limit=${limit}&offset=${offset}`;
        if (search) {
          url += `&search=${encodeURIComponent(search)}`;
        }
        return url;
      },
    }),

    createApplyJob: builder.mutation({
      query: (newApplyJob) => ({
        url: "job-apply",
        method: "POST",
        body: newApplyJob,
      }),
    }),

    updateBulkApplyJob: builder.mutation({
      query: (updatedApplyJobDetail) => ({
        url: `job-apply/bulk`,
        method: "PUT",
        body: updatedApplyJobDetail,
      }),
    }),

    updateApplyJob: builder.mutation({
      query: ({ updatedApplyJobDetail, id }) => ({
        url: `job-apply/${id}`,
        method: "PUT",
        body: updatedApplyJobDetail,
      }),
    }),

    patchApplyJob: builder.mutation({
      query: ({ updatedApplyJobDetail, id }) => ({
        url: `job-apply/${id}`,
        method: "PATCH",
        body: updatedApplyJobDetail,
      }),
    }),

    deleteApplyJob: builder.mutation({
      query: (id) => ({
        url: `job-apply/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetApplyJobByIdQuery,
  useGetCompaniesQuery,
  useGetMaxStepByJobQuery,
  useGetRecentPlacedQuery,
  useCreateApplyJobMutation,
  useUpdateApplyJobMutation,
  useUpdateBulkApplyJobMutation,
  usePatchApplyJobMutation,
  useDeleteApplyJobMutation,
} = apiApplyJob;
