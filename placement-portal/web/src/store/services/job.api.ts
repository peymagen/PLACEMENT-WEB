import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./api";

export const apiJob = createApi({
  reducerPath: "apiJob",
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    getJobById: builder.query({
      query: ({ id, limit = 10, offset = 0, search = "" }) => {
        let url = `job-list/${id}?limit=${limit}&offset=${offset}`;
        if (search) {
          url += `&search=${encodeURIComponent(search)}`;
        }
        return url;
      },
    }),
    getNextJobId: builder.query({
      query: () => `job-list/next-id`,
    }),
    getByJobId: builder.query({
      query: (id) => `job-list/job/${id}`,
    }),
    getJobs: builder.query({
      query: ({ limit = 10, offset = 0, search = "" }) => {
        let url = `job-list?limit=${limit}&offset=${offset}`;
        if (search) {
          url += `&search=${encodeURIComponent(search)}`;
        }
        return url;
      },
    }),

    createJob: builder.mutation({
      query: (newJob) => ({
        url: "job-list",
        method: "POST",
        body: newJob,
      }),
    }),

    updateJob: builder.mutation({
      query: ({ updatedJobDetail, id }) => ({
        url: `job-list/${id}`,
        method: "PUT",
        body: updatedJobDetail,
      }),
    }),

    patchJob: builder.mutation({
      query: ({ updatedJobDetail, id }) => ({
        url: `job-list/${id}`,
        method: "PATCH",
        body: updatedJobDetail,
      }),
    }),

    deleteJob: builder.mutation({
      query: (id) => ({
        url: `job-list/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetJobByIdQuery,
  useGetJobsQuery,
  useGetNextJobIdQuery,
  useGetByJobIdQuery,
  useCreateJobMutation,
  useUpdateJobMutation,
  usePatchJobMutation,
  useDeleteJobMutation,
} = apiJob;
