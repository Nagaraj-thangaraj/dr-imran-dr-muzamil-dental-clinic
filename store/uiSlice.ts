import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const uiSlice = createSlice({
  name: "ui",
  initialState: { menuOpen: false, appointmentOpen: false, showAllServices: false, presetService: null as string | null },
  reducers: {
    toggleMenu(state) { state.menuOpen = !state.menuOpen; },
    closeMenu(state) { state.menuOpen = false; },
    openAppointment(state, action: PayloadAction<string | undefined>) { state.appointmentOpen = true; state.menuOpen = false; state.presetService = action.payload ?? null; },
    closeAppointment(state) { state.appointmentOpen = false; },
    toggleServices(state) { state.showAllServices = !state.showAllServices; },
  },
});
export const { toggleMenu, closeMenu, openAppointment, closeAppointment, toggleServices } = uiSlice.actions;
export default uiSlice.reducer;
