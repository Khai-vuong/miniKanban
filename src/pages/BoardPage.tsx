import {
    DndContext,
    type DragEndEvent,
    type DragStartEvent,
    useSensors,
    useSensor,
    PointerSensor,
    KeyboardSensor,
    closestCenter,
    DragOverlay
} from "@dnd-kit/core";
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    horizontalListSortingStrategy
} from "@dnd-kit/sortable";

// import RootState from your store definition instead of @reduxjs/toolkit/query
import type { RootState } from "../store/store";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setColumns, setTasks } from "../store/Slices/Board.slice";
import { getTasks } from "../services/Task.service";
import { getColumns } from "../services/Column.service";
import ColumnComponent from "../components/Column";
import { toast } from "react-hot-toast";




export default function BoardPage() {

    const board = useSelector((state: RootState) => state.board);
    const dispatch = useDispatch();
    const [activeId, setActiveId] = useState<string | null>(null);

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    useEffect(() => {
        getColumns()
            .then(columns => {
                dispatch(setColumns(columns));
            });
    }, []);

    function handleDragStart(event: DragStartEvent) {
        setActiveId(event.active.id as string);
    }

    function handleDragEnd(event: DragEndEvent) {
        const { active, over } = event;
        console.log(`Active: ${active.id}, Over: ${over?.id}`);

        setActiveId(null); // Reset active id

        if (!over) return;

        // Check if we're dragging a column (column IDs should match column.id)
        const isColumnDrag = board.columns.some(col => col.id === active.id);

        if (isColumnDrag) {
            // Handle column reordering
            if (active.id !== over.id) {
                const oldColIndex = board.columns.findIndex(col => col.id === active.id);
                const newColIndex = board.columns.findIndex(col => col.id === over.id);
                dispatch(setColumns(arrayMove(board.columns, oldColIndex, newColIndex)));
            }
        } else {
            // Handle task movement between columns
            const activeTask = board.columns
                .flatMap(col => col.tasks)
                .find(task => task.id === active.id);

            if (activeTask) {

                const sourceColumn = board.columns.find(col =>
                    col.tasks.some(task => task.id === active.id)
                );

                const targetColumn = board.columns.find(col => col.id === over.id);

                if (sourceColumn && targetColumn) {
                    if (sourceColumn.id === targetColumn.id) {
                        return;
                    }

                    if (targetColumn.tasks.length === targetColumn.bandwidth) {
                        toast.error(`Column "${targetColumn.title}" is at full capacity!`);
                        return;
                    }

                    const updatedSourceColumn = {
                        ...sourceColumn,
                        tasks: sourceColumn.tasks.filter(task => task.id !== active.id)
                    };

                    const updatedTask = {
                        ...activeTask,
                        status: targetColumn.title
                    };
                    const updatedTargetColumn = {
                        ...targetColumn,
                        tasks: [...targetColumn.tasks, updatedTask]
                    };

                    const updatedColumns = board.columns.map(col => {
                        if (col.id === sourceColumn.id) return updatedSourceColumn;
                        if (col.id === targetColumn.id) return updatedTargetColumn;
                        return col;
                    });

                    dispatch(setColumns(updatedColumns));
                }
                else {
                    toast.error("Invalid source or target column");
                    return;
                }
            }
        }
    }

    // Helper function to get the active drag item: <Column | Task | null>
    const getActiveDragItem = () => {
        if (!activeId) return null;

        // Check if it's a task
        const activeTask = board.columns
            .flatMap(col => col.tasks)
            .find(task => task.id === activeId);

        if (activeTask) {
            return (
                <div className="bg-white shadow-xl rounded-lg p-4 m-2 w-[250px] rotate-3 border-2 border-blue-300">
                    <h3 className="text-lg font-semibold">{activeTask.title}</h3>
                    <p className="text-sm text-gray-600">{activeTask.description}</p>
                    <span className="text-xs text-gray-500">Status: {activeTask.status}</span>
                </div>
            );
        }

        // Check if it's a column
        const activeColumn = board.columns.find(col => col.id === activeId);
        if (activeColumn) {
            return (
                <div className="bg-slate-300 shadow-xl rounded-lg p-4 m-2 flex flex-col border-2 border-blue-500 w-[300px] h-[400px] rotate-1">
                    <div className="border-b-2 p-4 text-center">
                        <h2 className="text-lg font-bold">{activeColumn.title}</h2>
                    </div>
                    <div className="flex-1 overflow-hidden">
                        <div className="text-sm text-gray-600 p-2">
                            {activeColumn.tasks.length} task{activeColumn.tasks.length !== 1 ? 's' : ''}
                        </div>
                    </div>
                </div>
            );
        }

        return null;
    };
    return (
        <div className="board-page">
            <h2 className="text-xl font-semibold mb-4">Board</h2>
            <DndContext
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
                sensors={sensors}
                collisionDetection={closestCenter}
            >
                <SortableContext
                    items={board.columns.map(column => column.id)}
                    strategy={horizontalListSortingStrategy}
                >
                    <div className="flex flex-row">
                        {board.columns.map(column => (
                            <ColumnComponent key={column.id} column={column} />
                        ))}
                    </div>
                </SortableContext>

                <DragOverlay>
                    {getActiveDragItem()}
                </DragOverlay>
            </DndContext>
        </div>
    );
}