import {
    combineReducers,
    configureStore,
    createAction,
} from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { type TypedUseSelectorHook, useSelector } from 'react-redux';
import globalReducer from "../_shared/slice/global.slice";

import { useDispatch } from 'react-redux';

export const useAppDispatch = () => useDispatch<AppDispatch>();

// Create a reset action
export const resetAllApiState = createAction('global/resetAllApiState');

// Combine API slices and any other reducers
const combinedReducer = combineReducers({
   
    globalST: globalReducer,
});

// Root reducer with reset functionality
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const rootReducer = (state: any, action: any) => {
    if (action.type === resetAllApiState.type) {
        state = undefined;
    }
    return combinedReducer(state, action);
};

export const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) => 
        getDefaultMiddleware().concat(
         
        )
});

setupListeners(store.dispatch);

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;

export const useCPSelector: TypedUseSelectorHook<RootState> = useSelector;
  