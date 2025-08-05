import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./api";

export const apiStudentLink = createApi({
  reducerPath: "apiStudentLink",
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    getStudentLinkById: builder.query({
      query: ({ id, limit = 10, offset = 0, search = "" }) => {
        let url = `student-link/${id}?limit=${limit}&offset=${offset}`;
        if (search) {
          url += `&search=${encodeURIComponent(search)}`;
        }
        return url;
      },
    }),
    getStudentLinks: builder.query({
      query: ({ limit = 10, offset = 0, search = "" }) => {
        let url = `student-link?limit=${limit}&offset=${offset}`;
        if (search) {
          url += `&search=${encodeURIComponent(search)}`;
        }
        return url;
      },
    }),

    createStudentLink: builder.mutation({
      query: (newStudentLink) => ({
        url: "student-link",
        method: "POST",
        body: newStudentLink,
      }),
    }),
    updateStudentLink: builder.mutation({
      query: ({ updatedLinks, id }) => ({
        url: `student-link/${id}`,
        method: "PUT",
        body: updatedLinks,
      }),
    }),
    patchStudentLink: builder.mutation({
      query: ({ updatedLinks, id }) => ({
        url: `student-link/${id}`,
        method: "PATCH",
        body: updatedLinks,
      }),
    }),
    patchStudentProfile: builder.mutation({
      query: ({ updatedLinks, id }) => ({
        url: `student-link/profile/${id}`,
        method: "PATCH",
        body: updatedLinks,
      }),
    }),
    deleteStudentLink: builder.mutation({
      query: (id) => ({
        url: `student-link/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetStudentLinkByIdQuery,
  useGetStudentLinksQuery,
  useCreateStudentLinkMutation,
  useUpdateStudentLinkMutation,
  usePatchStudentLinkMutation,
  useDeleteStudentLinkMutation,
  usePatchStudentProfileMutation,
} = apiStudentLink;
