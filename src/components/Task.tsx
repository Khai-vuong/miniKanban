//https://www.youtube.com/watch?v=DVqVQwg_6_4&t=482s

import type { Task } from "../types";
import { useDraggable } from "@dnd-kit/core";
import { useSortable } from "@dnd-kit/sortable";

interface TaskProps {
    task: Task;
}

export default function TaskComponent({ task }: TaskProps) {
    const { attributes, listeners, setNodeRef, transform, isDragging } = useSortable({
        id: task.id,
    });

    const style = {
        transform: `translate3d(${transform?.x || 0}px, ${transform?.y || 0}px, 0)`,
        opacity: isDragging ? 0.5 : 1, // Make original semi-transparent during drag
    }

    return (
        <div
            ref={setNodeRef} {...attributes} {...listeners} style={style}
            className="task-component bg-white shadow-md rounded-lg p-4 m-2 w-[250px]"
        >
            <h3 className="text-lg font-semibold">{task.title}</h3>
            <p className="text-sm text-gray-600">{task.description}</p>
            <span className="text-xs text-gray-500">Status: {task.status}</span>
        </div>
    );
}