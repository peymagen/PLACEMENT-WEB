import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./api";

export const apiResponsibilities = createApi({
  reducerPath: "apiResponsibilities",
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    getResponsibilitiesById: builder.query({
      query: ({ id, limit = 10, offset = 0, search = "" }) => {
        let url = `responsibilities/${id}?limit=${limit}&offset=${offset}`;
        if (search) {
          url += `&search=${encodeURIComponent(search)}`;
        }
        return url;
      },
    }),
    getResponsibilitiess: builder.query({
      query: ({ limit = 10, offset = 0, search = "" }) => {
        let url = `responsibilities?limit=${limit}&offset=${offset}`;
        if (search) {
          url += `&search=${encodeURIComponent(search)}`;
        }
        return url;
      },
    }),

    createResponsibilities: builder.mutation({
      query: (newResponsibilities) => ({
        url: "responsibilities",
        method: "POST",
        body: newResponsibilities,
      }),
    }),
    updateResponsibilities: builder.mutation({
      query: ({ updatedPositions, id }) => ({
        url: `responsibilities/${id}`,
        method: "PUT",
        body: updatedPositions,
      }),
    }),
    patchResponsibilities: builder.mutation({
      query: ({ updatedPositions, id }) => ({
        url: `responsibilities/${id}`,
        method: "PATCH",
        body: updatedPositions,
      }),
    }),
    patchStudentProfile: builder.mutation({
      query: ({ updatedPositions, id }) => ({
        url: `responsibilities/profile/${id}`,
        method: "PATCH",
        body: updatedPositions,
      }),
    }),
    deleteResponsibilities: builder.mutation({
      query: (id) => ({
        url: `responsibilities/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetResponsibilitiesByIdQuery,
  useGetResponsibilitiessQuery,
  useCreateResponsibilitiesMutation,
  useUpdateResponsibilitiesMutation,
  usePatchResponsibilitiesMutation,
  useDeleteResponsibilitiesMutation,
  usePatchStudentProfileMutation,
} = apiResponsibilities;
