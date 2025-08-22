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
    DialogDescription
} from "./ui/dialog";
import TaskPopupMenubar from "./TaskPopupMenubar";
import { TagInDisplay } from "../utils/Tag";

import TextEditor from "./TextEditor";


interface TaskProps {
    task: Task; //-> Currently the only purpose is to get the task's id
}

function TaskCard({ task }: TaskProps) {
    return (
        <div>
            <div style={{ backgroundColor: task.color }} className="p-4 rounded-lg">
                <h3 className="text-2xl font-semibold">
                    {task.title}
                </h3>
            </div>
            <div
                className="text-sm text-gray-600 mt-2 px-4"
                dangerouslySetInnerHTML={{ __html: task.description || '' }}
            />
            <div className="text-xs text-gray-500 p-4">Status: {task.status}</div>


        </div>
    )
}

export default function TaskComponent({ task }: TaskProps) {
    const { tasks } = useSelector((state: RootState) => state.board);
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
                    ref={setNodeRef} {...attributes} {...listeners}
                    style={{
                        ...style,
                        backgroundColor: '#ffffff'
                    }}
                    className="shadow-md rounded-lg m-2 w-[250px] cursor-pointer hover:shadow-lg transition-shadow"
                >
                    <TaskCard task={currentTask} />
                </div>
            </DialogTrigger>

            <DialogContent style={{ width: "80vw", maxWidth: "80vw", backgroundColor: currentTask.color || '#ffffff', padding: 0 }}>
                <div className="px-8 py-4">
                    <DialogTitle>
                        <p className="text-2xl font-semibold">{task.title}</p>
                    </DialogTitle>
                    <DialogDescription className="font-bold text-gray-700 mt-2">
                        Status: {task.status}
                    </DialogDescription>
                </div>

                <div className="bg-white w-full px-8 py-4">
                    <TaskPopupMenubar task={currentTask} />

                    {/* List of tags */}
                    <div className="flex flex-row flex-wrap gap-1 w-full overflow-x-auto rounded p-1 mt-4 items-center">
                        <span className="font-bold whitespace-pre">Tags: </span>
                        {currentTask.tags.length > 0 ? (
                            currentTask.tags.map((tag) => (
                                <TagInDisplay key={tag.id} tag={tag} />
                            ))
                        ) : (
                            <span className="text-gray-400 text-xs">None</span>
                        )}
                    </div>

                    {/* List of assignees */}
                    <div className="flex flex-row flex-wrap gap-1 w-full overflow-x-auto rounded p-1 mt-2 items-center">
                        <span className="font-bold whitespace-pre">Assignees: </span>
                        {currentTask.assignees.length > 0 ? (
                            currentTask.assignees.map((assignee, idx) => (
                                <span key={idx}
                                    className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium hover:cursor-pointer"
                                >
                                    {assignee}
                                </span>
                            ))
                        ) : (
                            <span className="text-gray-400 text-xs">None</span>
                        )}
                    </div>

                    {/* Due Date */}
                    <div className="flex flex-row flex-wrap gap-1 w-full overflow-x-auto rounded p-1 mt-2 items-center">
                        <span className="font-bold whitespace-pre">Due Date: </span>
                        {currentTask.dueDate ? (
                            <span className="text-gray-600 text-md">{currentTask.dueDate}</span>
                        ) : (
                            <span className="text-gray-400 text-xs">None</span>
                        )}
                    </div>

                    <TextEditor task={currentTask} />
                </div>
            </DialogContent>
        </Dialog>
    );
}