import { createSlice } from "@reduxjs/toolkit";

interface VisaFormData {
  fullName: string;
  nationality: string;
  passportNumber: string;
  purpose: string;
}

const initialState: VisaFormData = {
  fullName: "",
  nationality: "",
  passportNumber: "",
  purpose: "",
};

const visaSlice = createSlice({
  name: "visa",
  initialState,
  reducers: {
    updateVisasForm: (state, action: { payload: Partial<VisaFormData> }) => {
      return { ...state, ...action.payload };
    },
    resetForm: () => initialState,
  },
});

export const { updateVisasForm, resetForm } = visaSlice.actions;
export default visaSlice.reducer;
