//https://www.youtube.com/watch?v=DVqVQwg_6_4&t=482s

import type { Task } from "../types";
import type { RootState } from "../store/store";
import { useSelector } from "react-redux";

import { useSortable } from "@dnd-kit/sortable";
import {
    Dialog,
    DialogTrigger,
    DialogContent,
    DialogTitle,
} from "./ui/dialog";
import TaskPopupMenubar from "./TaskPopupMenubar";
import { TagInDisplay } from "../utils/Tag";

interface TaskProps {
    task: Task; //-> Currently the only purpose is to get the task's id
}

function TaskCard({ task }: TaskProps) {
    return (
        <div>
            <h3 className="text-2xl font-semibold">{task.title}</h3>
            <p className="text-sm text-gray-600">{task.description}</p>
            <span className="text-xs text-gray-500">Status: {task.status}</span>
        </div>
    )
}

export default function TaskComponent({ task }: TaskProps) {
    const { tasks } = useSelector((state: RootState) => state.board);
    // Get the most up-to-date task from the store
    const currentTask = tasks.find(t => t.id === task.id) || task;

    const { attributes, listeners, setNodeRef, transform, isDragging } = useSortable({
        id: task.id,
    });

    const style = {
        transform: `translate3d(${transform?.x || 0}px, ${transform?.y || 0}px, 0)`,
        opacity: isDragging ? 0.5 : 1, // Make original semi-transparent during drag
    }

    return (
        <Dialog>
            <DialogTrigger asChild>
                <div
                    ref={setNodeRef} {...attributes} {...listeners} style={style}
                    className="bg-white shadow-md rounded-lg p-4 m-2 w-[250px] cursor-pointer hover:shadow-lg transition-shadow"
                >
                    <TaskCard task={task} />
                </div>
            </DialogTrigger>

            <DialogContent style={{ width: "80vw", maxWidth: "80vw" }}>
                <div>
                    <DialogTitle>
                        <TaskCard task={currentTask} />
                    </DialogTitle>

                    <TaskPopupMenubar task={currentTask} />

                    {/* List of tags */}
                    <div className="flex flex-row flex-wrap gap-1 w-full overflow-x-auto rounded p-1 mt-4">
                        <span className="font-bold whitespace-pre">Tags: </span>
                        {currentTask.tags.length > 0 ? (
                            currentTask.tags.map((tag) => (
                                <TagInDisplay key={tag.id} tag={tag} />
                            ))
                        ) : null}
                    </div>

                    {/* List of assignees */}
                    <div className="flex flex-row flex-wrap gap-1 w-full overflow-x-auto rounded p-1 mt-2">
                        <span className="font-bold whitespace-pre">Assignees: </span>
                        {currentTask.assignees.length > 0 ? (
                            currentTask.assignees.map((assignee, idx) => (
                                <span key={idx}
                                    className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium"
                                >
                                    {assignee}
                                </span>
                            ))
                        ) : (
                            <span className="text-gray-400 text-xs">None</span>
                        )}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}