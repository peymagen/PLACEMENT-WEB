import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./api";

export const apiCocurricular = createApi({
  reducerPath: "apiCocurricular",
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    getCocurricularById: builder.query({
      query: ({ id, limit = 10, offset = 0, search = "" }) => {
        let url = `co-curricular/${id}?limit=${limit}&offset=${offset}`;
        if (search) {
          url += `&search=${encodeURIComponent(search)}`;
        }
        return url;
      },
    }),
    getCompanies: builder.query({
      query: ({ limit = 10, offset = 0, search = "" }) => {
        let url = `co-curricular?limit=${limit}&offset=${offset}`;
        if (search) {
          url += `&search=${encodeURIComponent(search)}`;
        }
        return url;
      },
    }),

    createCocurricular: builder.mutation({
      query: (newCocurricular) => ({
        url: "co-curricular",
        method: "POST",
        body: newCocurricular,
      }),
    }),

    updateCocurricular: builder.mutation({
      query: ({ updatedCocurricular, id }) => ({
        url: `co-curricular/${id}`,
        method: "PUT",
        body: updatedCocurricular,
      }),
    }),

    patchCocurricular: builder.mutation({
      query: ({ updatedCocurricular, id }) => ({
        url: `co-curricular/${id}`,
        method: "PATCH",
        body: updatedCocurricular,
      }),
    }),

    deleteCocurricular: builder.mutation({
      query: (id) => ({
        url: `co-curricular/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetCocurricularByIdQuery,
  useGetCompaniesQuery,
  useCreateCocurricularMutation,
  useUpdateCocurricularMutation,
  usePatchCocurricularMutation,
  useDeleteCocurricularMutation,
} = apiCocurricular;
