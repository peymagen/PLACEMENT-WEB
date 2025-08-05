import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./api";

export const apiStudentSkill = createApi({
  reducerPath: "apiStudentSkill",
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    getStudentSkillById: builder.query({
      query: ({ id, limit = 10, offset = 0, search = "" }) => {
        let url = `student-skill/${id}?limit=${limit}&offset=${offset}`;
        if (search) {
          url += `&search=${encodeURIComponent(search)}`;
        }
        return url;
      },
    }),
    getStudentSkills: builder.query({
      query: ({ limit = 10, offset = 0, search = "" }) => {
        let url = `student-skill?limit=${limit}&offset=${offset}`;
        if (search) {
          url += `&search=${encodeURIComponent(search)}`;
        }
        return url;
      },
    }),

    createStudentSkill: builder.mutation({
      query: (newStudentSkill) => ({
        url: "student-skill",
        method: "POST",
        body: newStudentSkill,
      }),
    }),
    updateStudentSkill: builder.mutation({
      query: ({ updatedStudentSkill, id }) => ({
        url: `student-skill/${id}`,
        method: "PUT",
        body: updatedStudentSkill,
      }),
    }),
    patchStudentSkill: builder.mutation({
      query: ({ updatedStudentSkill, id }) => ({
        url: `student-skill/${id}`,
        method: "PATCH",
        body: updatedStudentSkill,
      }),
    }),
    patchStudentProfile: builder.mutation({
      query: ({ updatedStudentSkill, id }) => ({
        url: `student-skill/profile/${id}`,
        method: "PATCH",
        body: updatedStudentSkill,
      }),
    }),
    deleteStudentSkill: builder.mutation({
      query: (id) => ({
        url: `student-skill/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetStudentSkillByIdQuery,
  useGetStudentSkillsQuery,
  useCreateStudentSkillMutation,
  useUpdateStudentSkillMutation,
  usePatchStudentSkillMutation,
  useDeleteStudentSkillMutation,
  usePatchStudentProfileMutation,
} = apiStudentSkill;
