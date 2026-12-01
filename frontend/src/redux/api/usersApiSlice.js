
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
    })
  }),
});

export const {
  useLoginMutation,
  useLogoutMutation,
  useRegisterMutation,
  useProfileMutation
} = usersApiSlice;
