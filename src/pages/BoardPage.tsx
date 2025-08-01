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
import TaskComponent from "../components/Task";
import type { Task } from "../types";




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

    // function handleDragEnd(event: DragEndEvent) {
    //     console.log("Drag ended:", event);
    // }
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

                if (sourceColumn && targetColumn && sourceColumn.id !== targetColumn.id) {
                    // Remove task from source column
                    const updatedSourceColumn = {
                        ...sourceColumn,
                        tasks: sourceColumn.tasks.filter(task => task.id !== active.id)
                    };

                    // Add task to target column with updated status
                    const updatedTask = {
                        ...activeTask,
                        status: targetColumn.title // Update task status to match column
                    };
                    const updatedTargetColumn = {
                        ...targetColumn,
                        tasks: [...targetColumn.tasks, updatedTask]
                    };

                    // Update columns array
                    const updatedColumns = board.columns.map(col => {
                        if (col.id === sourceColumn.id) return updatedSourceColumn;
                        if (col.id === targetColumn.id) return updatedTargetColumn;
                        return col;
                    });

                    dispatch(setColumns(updatedColumns));
                }
            }
        }
    }

    // Helper function to get the active drag item
    const getActiveDragItem = () => {
        if (!activeId) return null;

        // Check if it's a task
        const activeTask = board.columns
            .flatMap(col => col.tasks)
            .find(task => task.id === activeId);

        if (activeTask) {
            return <TaskComponent task={activeTask} />;
        }

        // Check if it's a column
        const activeColumn = board.columns.find(col => col.id === activeId);
        if (activeColumn) {
            return <ColumnComponent column={activeColumn} />;
        }

        return null;
    }; return (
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