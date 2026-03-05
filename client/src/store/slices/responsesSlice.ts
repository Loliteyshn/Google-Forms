import { createSlice } from "@reduxjs/toolkit";

interface ResponsesState {
    responses: { [formId: string]: Array<{ questionId: string, value?: string, values?: string[] }> };
}

const initialState: ResponsesState = { responses: {} };

const responsesSlice = createSlice({
    name: "responses",
    initialState,
    reducers: {
        setResponse: (state, action) => {
            state.responses[action.payload.formId] = action.payload.answers;
        }
    }
});

export const { setResponse } = responsesSlice.actions;
export default responsesSlice.reducer;