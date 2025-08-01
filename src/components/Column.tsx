import type { Column, Task } from "../types"
import { useDraggable } from "@dnd-kit/core";
import { useSortable } from "@dnd-kit/sortable";
import TaskComponent from "./Task";

// export interface Column {
//   id: string;
//   order: number;
//   title: string;
//   tasks: Task[];
//   bandwidth?: number;
// }

type ColumnProps = {
    column: Column;
}

export default function ColumnComponent(props: ColumnProps) {
    const { column } = props;
    const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
        id: column.id,
    });

    const style = {
        transform: `translate3d(${transform?.x || 0}px, ${transform?.y || 0}px, 0)`,
        transition
    }

    return (
        <div ref={setNodeRef} {...attributes} {...listeners} style={style}
            className="bg-slate-300 shadow-md rounded-lg p-4 m-2 flex flex-col border-2 border-gray-400"
        >
            <h2 className="text-lg font-bold text-center border-b-2 p-4">{column.title}</h2>
            <ul>
                {column.tasks.map(task => (
                    <TaskComponent key={task.id} task={task} />
                ))}
            </ul>
        </div>
    );
}
