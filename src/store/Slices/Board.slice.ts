import { createSlice } from '@reduxjs/toolkit';
import type { Column, Tag, Task } from '../../types';

interface BoardState {
  columns: Column[];
  tasks: Task[];

  allUsers: string[];
  allTags: Tag[];
}
const initialState: BoardState = {
  columns: [],
  tasks: [],
  allUsers: [],
  allTags: [],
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
    setAllUsers: (state, action) => {
      state.allUsers = action.payload;
    },
    setAllTags: (state, action) => {
      state.allTags = action.payload;
    },
    addUser: (state, action) => {
      state.allUsers.push(action.payload);
    },
    addTag: (state, action) => {
      state.allTags.push(action.payload);
    },
  },
});

export const {
  setColumns,
  setTasks,
  addColumn,
  addTask,
  setAllUsers,
  setAllTags,
  addUser,
  addTag,
} = boardSlice.actions;
export const boardReducer = boardSlice.reducer;
