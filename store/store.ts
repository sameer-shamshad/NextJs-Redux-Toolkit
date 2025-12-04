import toolReducer from './features/tool';
import counterReducer from './features/counter';
import { configureStore, Middleware } from '@reduxjs/toolkit';
import { saveToolState } from './utils/localStorage';

// Middleware to save toolSlice state to localStorage
const localStorageMiddleware: Middleware = (store) => (next) => (action) => {
  const result = next(action);
  // Save tool state to localStorage after any action
  const toolState = store.getState().tool;
  saveToolState(toolState);
  return result;
};

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    tool: toolReducer,
    // posts: postsReducer,
    // comments: commentsReducer,
    // users: usersReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(localStorageMiddleware),
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;