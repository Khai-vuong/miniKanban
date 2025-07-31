import { createSlice } from '@reduxjs/toolkit';
import type { Column, Task } from '../../types';

interface BoardState {
  columns: Column[];
  tasks: Task[];
  //Board info for extended version
}

const initialState: BoardState = {
  columns: [],
  tasks: [],
};

const boardSlice = createSlice({
  name: 'board',
  initialState,
  reducers: {
    setColumns: (state, action) => {
      state.columns = action.payload;
    },
    setTasks: (state, action) => {
      state.tasks = action.payload;
    },
    addColumn: (state, action) => {
      state.columns.push(action.payload);
    },
    addTask: (state, action) => {
      state.tasks.push(action.payload);
    },
  },
});

export const { setColumns, setTasks, addColumn, addTask } = boardSlice.actions;
export const boardReducer = boardSlice.reducer;
