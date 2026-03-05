import { createSlice } from "@reduxjs/toolkit";
import type { Form } from "../../types/graphql";

interface FormsState {
    list: Form[];
    currentForm: Form | null;
}

const initialState: FormsState = {
    list: [],
    currentForm: null,
};

export const formSlice = createSlice({
    name: 'form',
    initialState,
    reducers: {
        setForms: (state, action) => {
            state.list = action.payload;
        },
        setCurrentForm: (state, action) => {
            state.currentForm = action.payload;
        }
    }
})

export const { setForms, setCurrentForm } = formSlice.actions;
export default formSlice.reducer;