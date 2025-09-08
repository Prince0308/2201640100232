import { createSlice } from "@reduxjs/toolkit";

const logsSlice = createSlice({
  name: "logs",
  initialState: {
    entries: [],
  },
  reducers: {
    addLog: (state, action) => {
      state.entries.push(action.payload);
    },
  },
});

export const { addLog } = logsSlice.actions;
export default logsSlice.reducer;
