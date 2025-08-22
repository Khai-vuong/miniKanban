import type { Tag } from './Tag.type';

export interface Task {
  id: string;
  title: string;
  tags: Tag[];

  description?: string;
  dueDate?: string; // Changed from Date to string (ISO format)
  assignees: string[];
  status?: string;
  priority?: string;

  color?: string;
}
