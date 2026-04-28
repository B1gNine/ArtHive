import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  unreadCount: 0,
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    setUnreadCount: (state, action) => {
      state.unreadCount = action.payload;
    },
  },
});

export const { setUnreadCount } = chatSlice.actions;
export default chatSlice.reducer;
