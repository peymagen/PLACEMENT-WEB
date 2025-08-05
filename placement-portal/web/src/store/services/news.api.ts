import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./api";

export const apiNews = createApi({
  reducerPath: "apiNews",
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    getNewsById: builder.query({
      query: ({ id, limit = 10, offset = 0, search = "" }) => {
        let url = `news/${id}?limit=${limit}&offset=${offset}`;
        if (search) {
          url += `&search=${encodeURIComponent(search)}`;
        }
        return url;
      },
    }),
    getByNewsId: builder.query({
      query: (id) => `news/${id}`,
    }),
    getNewss: builder.query({
      query: ({ limit = 10, offset = 0, search = "" }) => {
        let url = `news?limit=${limit}&offset=${offset}`;
        if (search) {
          url += `&search=${encodeURIComponent(search)}`;
        }
        return url;
      },
    }),
    getRecent: builder.query({
      query: () => `news/recent`,
    }),
    createNews: builder.mutation({
      query: (data) => ({
        url: "news",
        method: "POST",
        body: data,
      }),
    }),

    updateNews: builder.mutation({
      query: ({ data, id }) => ({
        url: `news/${id}`,
        method: "PUT",
        body: data,
      }),
    }),

    patchNews: builder.mutation({
      query: ({ data, id }) => ({
        url: `news/${id}`,
        method: "PATCH",
        body: data,
      }),
    }),

    deleteNews: builder.mutation({
      query: (id) => ({
        url: `news/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetNewsByIdQuery,
  useGetNewssQuery,
  useGetByNewsIdQuery,
  useGetRecentQuery,
  useCreateNewsMutation,
  useUpdateNewsMutation,
  usePatchNewsMutation,
  useDeleteNewsMutation,
} = apiNews;
