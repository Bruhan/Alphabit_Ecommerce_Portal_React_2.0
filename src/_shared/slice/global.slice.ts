import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type AEInitialState = { auth: string, role: "admin" | "user" | null };

const savedAuth = localStorage.getItem("auth") || '';
const savedRole = localStorage.getItem("role") || '';

const initialState: AEInitialState = { auth: savedAuth, role: savedRole as "admin" | "user" };

export const globalSlice = createSlice({
    name: 'global-slice',
    initialState,
    reducers: {
        setAuth: (state, action: PayloadAction<{ auth: string, role: "admin" | "user" }>) => {
            state.auth = action.payload.auth;
            state.role = action.payload.role;

            if(action.payload.auth && action.payload.auth.length > 0) {
                localStorage.setItem("auth", action.payload.auth);
                localStorage.setItem("role", action.payload.role);
            } else {
                localStorage.removeItem("auth");
                localStorage.removeItem("role");
            }
        },
        clearAuth: (state) => {
            state.auth = '';
            state.role = null;
            localStorage.removeItem("code");
            localStorage.removeItem("role");
        },
    },
});

export const { setAuth, clearAuth } = globalSlice.actions;

export default globalSlice.reducer;
