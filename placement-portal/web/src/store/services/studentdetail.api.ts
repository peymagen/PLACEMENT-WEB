import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./api";

export const apiStudentDetail = createApi({
  reducerPath: "apiStudentDetail",
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    getStudentDetailById: builder.query({
      query: (id) => `student-detail/${id}`,
    }),
    getStudentDetails: builder.query({
      query: ({ limit = 10, offset = 0, search = "" }) => {
        let url = `student-detail?limit=${limit}&offset=${offset}`;
        if (search) {
          url += `&search=${encodeURIComponent(search)}`;
        }
        return url;
      },
    }),

    createStudentDetail: builder.mutation({
      query: (newStudentDetail) => ({
        url: "student-detail",
        method: "POST",
        body: newStudentDetail,
      }),
    }),
    updateStudentDetail: builder.mutation({
      query: ({ updatedStudentDetail, id }) => ({
        url: `student-detail/${id}`,
        method: "PUT",
        body: updatedStudentDetail,
      }),
    }),
    patchStudentDetail: builder.mutation({
      query: ({ updatedStudentDetail, id }) => ({
        url: `student-detail/${id}`,
        method: "PATCH",
        body: updatedStudentDetail,
      }),
    }),
    patchStudentProfile: builder.mutation({
      query: ({ updatedStudentDetail, id }) => ({
        url: `student-detail/profile/${id}`,
        method: "PATCH",
        body: updatedStudentDetail,
      }),
    }),
    deleteStudentDetail: builder.mutation({
      query: (updatedStudentDetail) => ({
        url: `student-detail/${updatedStudentDetail.id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetStudentDetailByIdQuery,
  useGetStudentDetailsQuery,
  useCreateStudentDetailMutation,
  useUpdateStudentDetailMutation,
  usePatchStudentDetailMutation,
  useDeleteStudentDetailMutation,
  usePatchStudentProfileMutation,
} = apiStudentDetail;
