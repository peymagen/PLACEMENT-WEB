import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./api";

export const apiSalaryDetail = createApi({
  reducerPath: "apiSalaryDetail",
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    getSalaryDetailById: builder.query({
      query: (id) => `salary-detail/${id}`,
    }),
    getCompanies: builder.query({
      query: ({ limit = 10, offset = 0, search = "" }) => {
        let url = `salary-detail?limit=${limit}&offset=${offset}`;
        if (search) {
          url += `&search=${encodeURIComponent(search)}`;
        }
        return url;
      },
    }),

    createSalaryDetail: builder.mutation({
      query: (newSalaryDetail) => ({
        url: "salary-detail",
        method: "POST",
        body: newSalaryDetail,
      }),
    }),

    updateSalaryDetail: builder.mutation({
      query: (updatedSalaryDetailDetail) => ({
        url: `salary-detail/${updatedSalaryDetailDetail.id}`,
        method: "PUT",
        body: updatedSalaryDetailDetail,
      }),
    }),

    patchSalaryDetail: builder.mutation({
      query: ({ updatedSalaryDetailDetail, id }) => ({
        url: `salary-detail/${id}`,
        method: "PATCH",
        body: updatedSalaryDetailDetail,
      }),
    }),

    deleteSalaryDetail: builder.mutation({
      query: (id) => ({
        url: `salary-detail/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetSalaryDetailByIdQuery,
  useGetCompaniesQuery,
  useCreateSalaryDetailMutation,
  useUpdateSalaryDetailMutation,
  usePatchSalaryDetailMutation,
  useDeleteSalaryDetailMutation,
} = apiSalaryDetail;
