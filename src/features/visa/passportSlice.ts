import { createSlice } from "@reduxjs/toolkit";

interface PassportFormData {
  fullName: string;
  nationality: string;
  passportNumber: string;
  expiryDate: string; // new field – use string (e.g., "YYYY-MM-DD") or Date
  purpose: string; // keep if needed, remove if you consider it visa‑specific
}

const initialState: PassportFormData = {
  fullName: "",
  nationality: "",
  passportNumber: "",
  expiryDate: "", // initialise empty
  purpose: "", // keep or delete depending on your requirements
};

const passportSlice = createSlice({
  name: "passport",
  initialState,
  reducers: {
    updatePassportForm: (
      state,
      action: { payload: Partial<PassportFormData> },
    ) => {
      return { ...state, ...action.payload };
    },
    resetForm: () => initialState,
  },
});

export const { updatePassportForm, resetForm } = passportSlice.actions;
export default passportSlice.reducer;
