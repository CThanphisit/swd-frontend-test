import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface FormState {
  id: string;
  title: string | undefined;
  firstname: string;
  lastname: string;
  birthday: string;
  nationality: string | undefined;
  citizenId: string[];
  gender: "Male" | "Female" | "Unisex" | null;
  mobileCountryCode: string;
  mobilePhone: string;
  passportNo: string;
  expectedSalary: string;
}

export const initialState: FormState = {
  id: "",
  title: undefined,
  firstname: "",
  lastname: "",
  birthday: "",
  nationality: undefined,
  citizenId: ["", "", "", "", ""],
  gender: null,
  mobileCountryCode: "",
  mobilePhone: "",
  passportNo: "",
  expectedSalary: "",
};

const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    updateField: <K extends keyof FormState>(
      state: FormState,
      action: PayloadAction<{ key: K; value: FormState[K] }>,
    ) => {
      state[action.payload.key] = action.payload.value;
    },

    updateCitizenId: (
      state,
      action: PayloadAction<{ index: number; value: string }>,
    ) => {
      state.citizenId[action.payload.index] = action.payload.value;
    },
    setForm: (state, action: PayloadAction<FormState>) => {
      return action.payload;
    },

    resetForm: () => initialState,
  },
});

export const { updateField, updateCitizenId, resetForm, setForm } =
  formSlice.actions;

export default formSlice.reducer;
