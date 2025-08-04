import type { Column } from "../types/Column.type";
import type { Task } from "../types/Task.type";

export function TaskDragOverlay({ task }: { task: Task }) {
    return (
        <div className="bg-white shadow-xl rounded-lg p-4 m-2 w-[250px] rotate-3 border-2 border-blue-300">
            <h3 className="text-lg font-semibold">{task.title}</h3>
            <p className="text-sm text-gray-600">{task.description}</p>
            <span className="text-xs text-gray-500">Status: {task.status}</span>
        </div>
    );
}

export function ColumnDragOverlay({ column }: { column: Column }) {
    return (
        <div className="bg-slate-300 shadow-xl rounded-lg p-4 m-2 flex flex-col border-2 border-blue-500 w-[300px] h-[400px] rotate-1">
            <div className="border-b-2 p-4 text-center">
                <h2 className="text-lg font-bold">{column.title}</h2>
            </div>
            <div className="flex-1 overflow-hidden">
                <div className="text-sm text-gray-600 p-2">
                    {column.tasks.length} task{column.tasks.length !== 1 ? 's' : ''}
                </div>
            </div>
        </div>
    );
}
