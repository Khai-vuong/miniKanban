import type { Column } from '../types';
import { columns as c } from '../mocks/Columns.mock';

const columns: Column[] = c;

export function getColumns(): Promise<Column[]> {
  return new Promise(resolve => {
    setTimeout(() => resolve(columns), 1000);
  });
}

export function updateColumn(
  id: string,
  updatedColumn: Partial<Column>
): Promise<Column> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const columnIndex = columns.findIndex(column => column.id === id);
      if (columnIndex !== -1) {
        columns[columnIndex] = { ...columns[columnIndex], ...updatedColumn };
        resolve(columns[columnIndex]);
      } else {
        reject(new Error('Column not found'));
      }
    }, 1000);
  });
}
