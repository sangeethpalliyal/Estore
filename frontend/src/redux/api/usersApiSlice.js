
import { apiSlice } from "./apiSlice";
import { USERS_URL } from "../constants";
import { data } from "react-router-dom";

export const usersApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({

    // LOGIN API
    login: builder.mutation({
      query: (data) => ({
        url: `${USERS_URL}/auth`,
        method: "POST",
        body: data,
      }),
    }),

    // LOGOUT API
    logout: builder.mutation({
      query: () => ({
        url: `${USERS_URL}/logout`,
        method: "POST",
      }),
    }),


    // REGITSER API
    register: builder.mutation({
      query:()=>({
        url: USERS_URL,
        method: "POST",
        body:data
      })
    }),

    //profile API
    profile:builder.mutation({
      query:data => ({
        url:`${USERS_URL}/profile`,
        method:"PUT",
        body:data
      })
    }),

    //GET USERS API

    getUsers:builder.query({
      query:() => ({
        url:USERS_URL
      }),
      providesTags:['User'],
      keepUnusedDataFor:5,
    }),

    //DELETE USER API

    deleteUser:builder.mutation({
      query:userId => ({
        url:`${USERS_URL}/${userId}`,
        method:"DELETE"
      })
    }),

    //GET USER DETAILS
    getUserDetails:builder.query({
      query:(id) => ({
        url:`${USERS_URL}/${id}`
      }),
      keepUnusedDataFor:5
    }),

    //UPDATE USER API

    updateUser:builder.mutation({
      query:(data) => ({
        url:`${USERS_URL}/${data.userId}`,
        method:"PUT",
        body:data
      }),
      invalidatesTags:['User']
    })
  }),
});

export const {
  useLoginMutation,
  useLogoutMutation,
  useRegisterMutation,
  useProfileMutation,
  useGetUsersQuery,
  useDeleteUserMutation,
  useGetUserDetailsQuery,
  useUpdateUserMutation
} = usersApiSlice;
