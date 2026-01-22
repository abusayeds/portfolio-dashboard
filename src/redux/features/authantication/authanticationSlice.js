
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  token: null,
};

const loginSlice = createSlice({
  name: "login",
  initialState,
  reducers: {
    setUser: (state, action) => {
      const { user, token } = action.payload;
      state.user = user;
      state.token = token;
    },
    logOut: (state) => {
      state.user = null;
      state.token = null;
    },
  },
});
export const { setUser, logOut } = loginSlice.actions;
export default loginSlice.reducer;
export const selectCurrentToken = (state) => state.UserDetails.token;
export const selectCurrentUser = (state) => state.UserDetails.user;
