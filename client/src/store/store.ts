import { configureStore } from '@reduxjs/toolkit';
import { api } from '../api/graphqlApi';
import formsReducer from './slices/formSlice'
import responsesReducer from './slices/responsesSlice'

export const store = configureStore({
    reducer: {
        [api.reducerPath]: api.reducer,
        form: formsReducer,
        responses: responsesReducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(api.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;