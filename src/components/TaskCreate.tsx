import { Plus } from "lucide-react";
import { Textarea, Button } from "./ui";
import { useRef } from "react";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { setColumns, setTasks } from "../store/Slices/Board.slice";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";
import { createTask } from "../services/Task.service";

type TaskCreateProps = {
    columnId?: string;
    onExit?: () => void;
};

export default function TaskCreate(props: TaskCreateProps) {
    const { columnId, onExit } = props;
    const titleInputRef = useRef<HTMLTextAreaElement>(null);
    const dispatch = useDispatch();
    const board = useSelector((state: RootState) => state.board);

    const createNewTask = async () => {
        const taskTitle = titleInputRef.current?.value?.trim();

        if (!taskTitle) {
            toast.error("Please enter a task title");
            return;
        }

        if (!columnId) {
            toast.error("No column specified");
            return;
        }

        try {
            const loadingToastId = toast.loading("Creating task...");

            createTask({
                title: taskTitle,
                status: columnId,
            })
                .then((newTask) => {
                    const newTaskList = [...board.tasks, newTask];
                    dispatch(setTasks(newTaskList));

                    const updatedColumns = board.columns.map(column => {
                        return column.id === columnId ? { ...column, tasks: [...column.tasks, newTask] } : column;
                    });

                    dispatch(setColumns(updatedColumns));

                });

            toast.dismiss(loadingToastId);
            toast.success(`Task "${taskTitle}" created successfully!`);

            titleInputRef.current!.value = '';
            if (onExit) {
                onExit();
            }

        } catch (error) {
            toast.error("Failed to create task. Please try again.");
            console.error("Error creating task:", error);
        }
    }

    return (
        <div className=" rounded-lg w-[250px]">
            <Textarea ref={titleInputRef} placeholder="Enter the title or a link" className="mb-2 bg-white" />
            <div className="flex justify-center">
                <Button variant="secondary" className="w-[120px] mr-2" onClick={createNewTask}>
                    <Plus className="mr-2" />
                    Add Task
                </Button>
                <Button variant="outline" className="w-[120px]" onClick={props.onExit}>
                    Cancel
                </Button>
            </div>
        </div>
    );
}