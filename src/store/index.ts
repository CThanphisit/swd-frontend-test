import { configureStore } from "@reduxjs/toolkit";
import formReducer from "./formSlice";
import languageReducer from "./languageSlice";

export const store = configureStore({
  reducer: {
    form: formReducer,
    language: languageReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
