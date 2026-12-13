import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Appointment {
  id: string; name: string; phone: string; doctor: string; service: string; date: string; message: string;
}
interface State { submitted: Appointment[]; success: boolean }
const initialState: State = { submitted: [], success: false };

const appointmentSlice = createSlice({
  name: "appointment",
  initialState,
  reducers: {
    addAppointment(state, action: PayloadAction<Omit<Appointment, "id">>) {
      state.submitted.push({ id: crypto.randomUUID(), ...action.payload });
      state.success = true;
    },
    resetSuccess(state) { state.success = false; },
  },
});
export const { addAppointment, resetSuccess } = appointmentSlice.actions;
export default appointmentSlice.reducer;
