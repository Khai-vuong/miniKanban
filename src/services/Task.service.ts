import { Tasks as t } from '../mocks/Tasks.mock';
import type { Task } from '../types';

const tasks = t;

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
