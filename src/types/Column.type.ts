import type { Task } from './Task.type';

export interface Column {
  id: string;
  order: number;
  title: string;
  tasks: Task[];
  bandwidth?: number;
}
