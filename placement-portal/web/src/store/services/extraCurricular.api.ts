import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./api";

export const apiExtraCurricular = createApi({
  reducerPath: "apiExtraCurricular",
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    getExtraCurricularById: builder.query({
      query: ({ id, limit = 10, offset = 0, search = "" }) => {
        let url = `extra-curricular/${id}?limit=${limit}&offset=${offset}`;
        if (search) {
          url += `&search=${encodeURIComponent(search)}`;
        }
        return url;
      },
    }),
    getExtraCurriculars: builder.query({
      query: ({ limit = 10, offset = 0, search = "" }) => {
        let url = `extra-curricular?limit=${limit}&offset=${offset}`;
        if (search) {
          url += `&search=${encodeURIComponent(search)}`;
        }
        return url;
      },
    }),

    createExtraCurricular: builder.mutation({
      query: (newExtraCurricular) => ({
        url: "extra-curricular",
        method: "POST",
        body: newExtraCurricular,
      }),
    }),
    updateExtraCurricular: builder.mutation({
      query: ({ updatedExtraCurricular, id }) => ({
        url: `extra-curricular/${id}`,
        method: "PUT",
        body: updatedExtraCurricular,
      }),
    }),
    patchExtraCurricular: builder.mutation({
      query: ({ updatedExtraCurricular, id }) => ({
        url: `extra-curricular/${id}`,
        method: "PATCH",
        body: updatedExtraCurricular,
      }),
    }),
    patchStudentProfile: builder.mutation({
      query: ({ updatedExtraCurricular, id }) => ({
        url: `extra-curricular/profile/${id}`,
        method: "PATCH",
        body: updatedExtraCurricular,
      }),
    }),
    deleteExtraCurricular: builder.mutation({
      query: (id) => ({
        url: `extra-curricular/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetExtraCurricularByIdQuery,
  useGetExtraCurricularsQuery,
  useCreateExtraCurricularMutation,
  useUpdateExtraCurricularMutation,
  usePatchExtraCurricularMutation,
  useDeleteExtraCurricularMutation,
  usePatchStudentProfileMutation,
} = apiExtraCurricular;
