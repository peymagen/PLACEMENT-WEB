import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./api";

export const apiSelection = createApi({
  reducerPath: "apiSelection",
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    getSelectionById: builder.query({
      query: (id) => `selection-process/${id}`,
    }),
    getCompanies: builder.query({
      query: ({ limit = 10, offset = 0, search = "" }) => {
        let url = `selection-process?limit=${limit}&offset=${offset}`;
        if (search) {
          url += `&search=${encodeURIComponent(search)}`;
        }
        return url;
      },
    }),

    createSelection: builder.mutation({
      query: (newSelection) => ({
        url: "selection-process",
        method: "POST",
        body: newSelection,
      }),
    }),

    updateSelection: builder.mutation({
      query: (updatedSelectionDetail) => ({
        url: `selection-process/${updatedSelectionDetail.id}`,
        method: "PUT",
        body: updatedSelectionDetail,
      }),
    }),

    patchSelection: builder.mutation({
      query: ({ updatedSelectionDetail, id }) => ({
        url: `selection-process/${id}`,
        method: "PATCH",
        body: updatedSelectionDetail,
      }),
    }),

    deleteSelection: builder.mutation({
      query: (id) => ({
        url: `selection-process/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetSelectionByIdQuery,
  useGetCompaniesQuery,
  useCreateSelectionMutation,
  useUpdateSelectionMutation,
  usePatchSelectionMutation,
  useDeleteSelectionMutation,
} = apiSelection;
