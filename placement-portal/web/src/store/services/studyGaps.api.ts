import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./api";

export const apiStudyGap = createApi({
  reducerPath: "apiStudyGap",
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    getStudyGapById: builder.query({
      query: ({ id, limit = 10, offset = 0, search = "" }) => {
        let url = `study-gap/${id}?limit=${limit}&offset=${offset}`;
        if (search) {
          url += `&search=${encodeURIComponent(search)}`;
        }
        return url;
      },
    }),
    getStudyGaps: builder.query({
      query: ({ limit = 10, offset = 0, search = "" }) => {
        let url = `study-gap?limit=${limit}&offset=${offset}`;
        if (search) {
          url += `&search=${encodeURIComponent(search)}`;
        }
        return url;
      },
    }),

    createStudyGap: builder.mutation({
      query: (newStudyGap) => ({
        url: "study-gap",
        method: "POST",
        body: newStudyGap,
      }),
    }),
    updateStudyGap: builder.mutation({
      query: ({ updatedStudyGap, id }) => ({
        url: `study-gap/${id}`,
        method: "PUT",
        body: updatedStudyGap,
      }),
    }),
    patchStudyGap: builder.mutation({
      query: ({ updatedStudyGap, id }) => ({
        url: `study-gap/${id}`,
        method: "PATCH",
        body: updatedStudyGap,
      }),
    }),
    patchAcademicProfile: builder.mutation({
      query: ({ updatedStudyGap, id }) => ({
        url: `study-gap/profile/${id}`,
        method: "PATCH",
        body: updatedStudyGap,
      }),
    }),
    deleteStudyGap: builder.mutation({
      query: (id) => ({
        url: `study-gap/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetStudyGapByIdQuery,
  useGetStudyGapsQuery,
  useCreateStudyGapMutation,
  useUpdateStudyGapMutation,
  usePatchStudyGapMutation,
  useDeleteStudyGapMutation,
  usePatchAcademicProfileMutation,
} = apiStudyGap;
