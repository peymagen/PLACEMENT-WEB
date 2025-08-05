import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./api";

export const apiCompany = createApi({
  reducerPath: "apiCompany",
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    getCompanyById: builder.query({
      query: (id) => `company/${id}`,
    }),
    getCompanies: builder.query({
      query: ({ limit = 10, offset = 0, search = "" }) => {
        let url = `company?limit=${limit}&offset=${offset}`;
        if (search) {
          url += `&search=${encodeURIComponent(search)}`;
        }
        return url;
      },
    }),

    createCompany: builder.mutation({
      query: (newCompany) => ({
        url: "company",
        method: "POST",
        body: newCompany,
      }),
    }),

    updateCompany: builder.mutation({
      query: ({ updatedCompanyDetail, id }) => ({
        url: `company/${id}`,
        method: "PUT",
        body: updatedCompanyDetail,
      }),
    }),

    patchCompany: builder.mutation({
      query: ({ updatedCompanyDetail, id }) => ({
        url: `company/profile/${id}`,
        method: "PATCH",
        body: updatedCompanyDetail,
      }),
    }),

    deleteCompany: builder.mutation({
      query: (id) => ({
        url: `company/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetCompanyByIdQuery,
  useGetCompaniesQuery,
  useCreateCompanyMutation,
  useUpdateCompanyMutation,
  usePatchCompanyMutation,
  useDeleteCompanyMutation,
} = apiCompany;
