import { Tasks } from './Tasks.mock';

export const columns = [
  {
    id: 'requested',
    title: 'Requested',
    taskIds: Tasks.filter(task => task.status === 'Requested').map(
      task => task.id
    ),
  },
  {
    id: 'in-progress',
    title: 'In Progress',
    taskIds: Tasks.filter(task => task.status === 'In Progress').map(
      task => task.id
    ),
  },
  {
    id: 'review',
    title: 'Review',
    taskIds: Tasks.filter(task => task.status === 'Review').map(
      task => task.id
    ),
  },
  {
    id: 'done',
    title: 'Done',
    taskIds: Tasks.filter(task => task.status === 'Done').map(task => task.id),
  },
];
