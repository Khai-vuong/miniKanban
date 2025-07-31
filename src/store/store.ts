import { configureStore } from '@reduxjs/toolkit';
import { boardReducer } from './Slices/Board.slice';

export const store = configureStore({
  reducer: {
    board: boardReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
