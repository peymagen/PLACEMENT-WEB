import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./api";

export const apiEligibleByCourse = createApi({
  reducerPath: "apiEligibleByCourse",
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    getEligibleByCourseById: builder.query({
      query: (id) => `eligible-by-course/${id}`,
    }),
    getCompanies: builder.query({
      query: ({ limit = 10, offset = 0, search = "" }) => {
        let url = `eligible-by-course?limit=${limit}&offset=${offset}`;
        if (search) {
          url += `&search=${encodeURIComponent(search)}`;
        }
        return url;
      },
    }),

    createEligibleByCourse: builder.mutation({
      query: (newEligibleByCourse) => ({
        url: "eligible-by-course",
        method: "POST",
        body: newEligibleByCourse,
      }),
    }),

    updateEligibleByCourse: builder.mutation({
      query: (updatedEligibleByCourseDetail) => ({
        url: `eligible-by-course/${updatedEligibleByCourseDetail.id}`,
        method: "PUT",
        body: updatedEligibleByCourseDetail,
      }),
    }),

    patchEligibleByCourse: builder.mutation({
      query: ({ updatedEligibleByCourseDetail, id }) => ({
        url: `eligible-by-course/${id}`,
        method: "PATCH",
        body: updatedEligibleByCourseDetail,
      }),
    }),

    deleteEligibleByCourse: builder.mutation({
      query: (id) => ({
        url: `eligible-by-course/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetEligibleByCourseByIdQuery,
  useGetCompaniesQuery,
  useCreateEligibleByCourseMutation,
  useUpdateEligibleByCourseMutation,
  usePatchEligibleByCourseMutation,
  useDeleteEligibleByCourseMutation,
} = apiEligibleByCourse;
