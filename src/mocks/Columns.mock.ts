import type { Column } from '../types';
import { Tasks } from './Tasks.mock';

export const columns: Column[] = [
  {
    id: 'requested',
    order: 1,
    title: 'Requested',
    tasks: Tasks.filter(task => task.status === 'Requested'),
    bandwidth: 5,
  },
  {
    id: 'in-progress',
    order: 2,
    title: 'In Progress',
    tasks: Tasks.filter(task => task.status === 'In Progress'),
    bandwidth: 3,
  },
  {
    id: 'review',
    order: 3,
    title: 'Review',
    tasks: Tasks.filter(task => task.status === 'Review'),
    bandwidth: 4,
  },
  {
    id: 'done',
    order: 4,
    title: 'Done',
    tasks: Tasks.filter(task => task.status === 'Done'),
  },
];
