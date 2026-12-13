import { configureStore } from "@reduxjs/toolkit";
import appointment from "./appointmentSlice";
import ui from "./uiSlice";

export const makeStore = () => configureStore({ reducer: { appointment, ui } });
export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
