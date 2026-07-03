import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ProfileState {
  photoUrl: string | null;
}

const initialState: ProfileState = {
  photoUrl: null,
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    setphoto: (state, action: PayloadAction<string>) => {
      state.photoUrl = action.payload;
    },
  },
});

export const { setphoto } = profileSlice.actions;
export default profileSlice.reducer;
