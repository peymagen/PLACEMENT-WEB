import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./api";

export const apiEvent = createApi({
  reducerPath: "apiEvent",
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    getEventById: builder.query({
      query: ({ id, limit = 10, offset = 0, search = "" }) => {
        let url = `event/${id}?limit=${limit}&offset=${offset}`;
        if (search) {
          url += `&search=${encodeURIComponent(search)}`;
        }
        return url;
      },
    }),
    getByEventId: builder.query({
      query: ({ limit = 10, offset = 0, search = "" }) => {
        let url = `event?limit=${limit}&offset=${offset}`;
        if (search) {
          url += `&search=${encodeURIComponent(search)}`;
        }
        return url;
      },
    }),
    getEvents: builder.query({
      query: ({ limit = 10, offset = 0, search = "" }) => {
        let url = `event?limit=${limit}&offset=${offset}`;
        if (search) {
          url += `&search=${encodeURIComponent(search)}`;
        }
        return url;
      },
    }),
    getUpcoming: builder.query({
      query: () => `event/upcoming`,
    }),
    createEvent: builder.mutation({
      query: (newEvent) => ({
        url: "event",
        method: "POST",
        body: newEvent,
      }),
    }),

    updateEvent: builder.mutation({
      query: ({ data, id }) => ({
        url: `event/${id}`,
        method: "PUT",
        body: data,
      }),
    }),

    patchEvent: builder.mutation({
      query: ({ data, id }) => ({
        url: `event/${id}`,
        method: "PATCH",
        body: data,
      }),
    }),

    deleteEvent: builder.mutation({
      query: (id) => ({
        url: `event/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetEventByIdQuery,
  useGetEventsQuery,
  useGetByEventIdQuery,
  useGetUpcomingQuery,
  useCreateEventMutation,
  useUpdateEventMutation,
  usePatchEventMutation,
  useDeleteEventMutation,
} = apiEvent;
