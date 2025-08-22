import type { Task } from '../types';
import Tags from './Tags.mock';
import { users } from './User.mock';

export const Tasks: Task[] = [
  {
    id: 'task_1',
    title: 'Design login page',
    description: 'Create wireframes and UI for the login page.',
    status: 'Requested',
    color: '#29B6F6', // more saturated blue
    tags: [
      Tags[0],
      Tags[1],
      Tags[2],
      Tags[3],
      Tags[4],
      Tags[5],
      Tags[6],
      Tags[7],
    ],
    dueDate: '01-07-2024',
    assignees: [users[0], users[1]],
  },
  {
    id: 'task_2',
    title: 'Implement authentication',
    description: 'Set up backend authentication logic.',
    status: 'In Progress',
    color: '#00E676', // more saturated green
    tags: [Tags[1], Tags[2]],
    dueDate: '05-07-2024',
    assignees: [users[2], users[3]],
  },
  {
    id: 'task_3',
    title: 'Setup database schema',
    description: 'Design and implement the initial database schema.',
    status: 'Done',
    color: '#FFF176', // more saturated yellow
    tags: [Tags[2]],
    dueDate: '28-06-2024',
    assignees: [users[3]],
  },
  {
    id: 'task_4',
    title: 'Create Kanban board UI',
    description: 'Develop the main Kanban board interface.',
    status: 'Requested',
    color: '#FF80AB', // more saturated pink
    tags: [Tags[0], Tags[3]],
    dueDate: '10-07-2024',
    assignees: [users[4]],
  },
  {
    id: 'task_5',
    title: 'Write unit tests',
    description: 'Add unit tests for task management features.',
    status: 'In Progress',
    color: '#4DD0E1', // more saturated cyan
    tags: [Tags[4]],
    dueDate: '08-07-2024',
    assignees: [users[5]],
  },
  {
    id: 'task_6',
    title: 'Integrate API endpoints',
    description: 'Connect frontend with backend API endpoints.',
    status: 'Requested',
    color: '#F06292', // more saturated magenta
    tags: [Tags[1]],
    dueDate: '12-07-2024',
    assignees: [users[6]],
  },
  {
    id: 'task_7',
    title: 'Fix bug in task drag-and-drop',
    description: 'Resolve issues with moving tasks between columns.',
    status: 'In Progress',
    color: '#9575CD', // more saturated purple
    tags: [Tags[3]],
    dueDate: '03-07-2024',
    assignees: [users[7]],
  },
  {
    id: 'task_8',
    title: 'Update documentation',
    description: 'Document all API endpoints and usage.',
    status: 'Done',
    color: '#FFB74D', // more saturated orange
    tags: [Tags[4]],
    dueDate: '30-06-2024',
    assignees: [users[8]],
  },
  {
    id: 'task_9',
    title: 'Deploy to staging',
    description: 'Deploy the latest build to the staging environment.',
    status: 'Review',
    color: '#66BB6A', // more saturated mint
    tags: [Tags[2], Tags[4]],
    dueDate: '15-07-2024',
    assignees: [users[9]],
  },
];
