import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type Language = "en" | "th";

const languageSlice = createSlice({
  name: "language",
  initialState: { lang: "en" as Language },
  reducers: {
    setLanguage(state, action: PayloadAction<Language>) {
      state.lang = action.payload;
    },
  },
});

export const { setLanguage } = languageSlice.actions;
export default languageSlice.reducer;
