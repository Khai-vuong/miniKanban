import type { Tag } from './Tag.type';

export interface Task {
  id: string;
  title: string;
  tags: Tag[];

  description?: string;
  dueDate?: Date;
  assignees: string[];
  status?: string;
  priority?: string;
}
