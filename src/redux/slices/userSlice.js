import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  userId: null, // User ID of the logged-in user
  isLoggedIn: false, // Login status
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    login: (state, action) => {
      const { userId} = action.payload;
      state.userId = userId;
      state.isLoggedIn = true;
    },
    logout: (state) => {
      state.userId = null;
      state.isLoggedIn = false;
    },
  },
});

export const { login, logout } = userSlice.actions;
export default userSlice.reducer;