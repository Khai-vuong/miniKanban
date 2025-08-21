import { Tasks as t } from '../mocks/Tasks.mock';
import type { Task } from '../types';

let tasks = t;

export function getTasks(): Promise<Task[]> {
  return new Promise(resolve => {
    setTimeout(() => resolve(tasks), 1000);
  });
}

export function updateTask(
  id: string,
  updatedTask: Partial<Task>
): Promise<Task> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const taskIndex = tasks.findIndex(task => task.id === id);
      if (taskIndex !== -1) {
        tasks[taskIndex] = { ...tasks[taskIndex], ...updatedTask };
        resolve(tasks[taskIndex]);
      } else {
        reject(new Error('Task not found'));
      }
    }, 1000);
  });
}

// **Create Task**
export async function createTask(newTask: Partial<Task>): Promise<Task> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const skeletonTask: Task = {
        id: `task_${tasks.length + 1}`,
        title: '',
        tags: [],
        assignees: [],
      };

      if (newTask && newTask.title) {
        const createdTask = { ...skeletonTask, ...newTask };

        const newTasks = [...tasks, createdTask];

        tasks = newTasks;
        resolve(createdTask);
      } else {
        reject(new Error('Invalid task data'));
      }
    }, 1000);
  });
}

// export interface Task {
//   id: string;
//   title: string;
//   tags: Tag[];

//   description?: string;
//   dueDate?: Date;
//   assignees: string[];
//   status?: string;
//   priority?: string;
// }
