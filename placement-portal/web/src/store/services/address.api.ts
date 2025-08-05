import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "./api";

export const apiAddress = createApi({
  reducerPath: "apiAddress",
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    getAddressById: builder.query({
      query: (id) => `address/${id}`,
    }),
    getCompanies: builder.query({
      query: ({ limit = 10, offset = 0, search = "" }) => {
        let url = `address?limit=${limit}&offset=${offset}`;
        if (search) {
          url += `&search=${encodeURIComponent(search)}`;
        }
        return url;
      },
    }),

    createAddress: builder.mutation({
      query: (newAddress) => ({
        url: "address",
        method: "POST",
        body: newAddress,
      }),
    }),

    updateAddress: builder.mutation({
      query: ({ updatedAddress, id }) => ({
        url: `address/${id}`,
        method: "PUT",
        body: updatedAddress,
      }),
    }),

    patchAddress: builder.mutation({
      query: ({ updatedAddress, id }) => ({
        url: `address/${id}`,
        method: "PATCH",
        body: updatedAddress,
      }),
    }),

    deleteAddress: builder.mutation({
      query: (id) => ({
        url: `address/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetAddressByIdQuery,
  useGetCompaniesQuery,
  useCreateAddressMutation,
  useUpdateAddressMutation,
  usePatchAddressMutation,
  useDeleteAddressMutation,
} = apiAddress;
