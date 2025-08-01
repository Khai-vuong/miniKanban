//https://www.youtube.com/watch?v=DVqVQwg_6_4&t=482s

import type { Task } from "../types";

interface TaskProps {
    task: Task;
}

export default function TaskComponent({ task }: TaskProps) {
    return (
        <div className="task-component bg-white shadow-md rounded-lg p-4 m-2 w-[250px]">
            <h3 className="text-lg font-semibold">{task.title}</h3>
            <p className="text-sm text-gray-600">{task.description}</p>
            <span className="text-xs text-gray-500">Status: {task.status}</span>
        </div>
    );
}