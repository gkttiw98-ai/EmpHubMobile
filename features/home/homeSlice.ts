import { createSlice } from "@reduxjs/toolkit";
import { extraReducers } from "./extraReducer";

const homeSlice = createSlice({
  name: "home",
  initialState: {},
  reducers: {},
  extraReducers: extraReducers
});

export const {} = homeSlice.actions;
export default homeSlice.reducer;
