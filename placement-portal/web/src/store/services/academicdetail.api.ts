import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./api";

export const apiAcademicDetail = createApi({
  reducerPath: "apiAcademicDetail",
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    getAcademicDetailById: builder.query({
      query: ({ id, limit = 10, offset = 0, search = "" }) => {
        let url = `academic-detail/${id}?limit=${limit}&offset=${offset}`;
        if (search) {
          url += `&search=${encodeURIComponent(search)}`;
        }
        return url;
      },
    }),
    getAcademicDetails: builder.query({
      query: ({ limit = 10, offset = 0, search = "" }) => {
        let url = `academic-detail?limit=${limit}&offset=${offset}`;
        if (search) {
          url += `&search=${encodeURIComponent(search)}`;
        }
        return url;
      },
    }),

    createAcademicDetail: builder.mutation({
      query: (newAcademicDetail) => ({
        url: "academic-detail",
        method: "POST",
        body: newAcademicDetail,
      }),
    }),
    updateAcademicDetail: builder.mutation({
      query: ({ updatedAcademicDetail, id }) => ({
        url: `academic-detail/${id}`,
        method: "PUT",
        body: updatedAcademicDetail,
      }),
    }),
    patchAcademicDetail: builder.mutation({
      query: ({ updatedAcademicDetail, id }) => ({
        url: `academic-detail/${id}`,
        method: "PATCH",
        body: updatedAcademicDetail,
      }),
    }),
    patchAcademicProfile: builder.mutation({
      query: ({ updatedAcademicDetail, id }) => ({
        url: `academic-detail/profile/${id}`,
        method: "PATCH",
        body: updatedAcademicDetail,
      }),
    }),
    deleteAcademicDetail: builder.mutation({
      query: (id) => ({
        url: `academic-detail/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetAcademicDetailByIdQuery,
  useGetAcademicDetailsQuery,
  useCreateAcademicDetailMutation,
  useUpdateAcademicDetailMutation,
  usePatchAcademicDetailMutation,
  useDeleteAcademicDetailMutation,
  usePatchAcademicProfileMutation,
} = apiAcademicDetail;
