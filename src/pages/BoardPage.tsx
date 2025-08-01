import {
    DndContext,
    type DragEndEvent,
    useSensors,
    useSensor,
    PointerSensor,
    KeyboardSensor,
    closestCenter
} from "@dnd-kit/core";
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    horizontalListSortingStrategy
} from "@dnd-kit/sortable";

// import RootState from your store definition instead of @reduxjs/toolkit/query
import type { RootState } from "../store/store";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setColumns, setTasks } from "../store/Slices/Board.slice";
import { getTasks } from "../services/Task.service";
import { getColumns } from "../services/Column.service";
import ColumnComponent from "../components/Column";




export default function BoardPage() {

    const board = useSelector((state: RootState) => state.board);
    const dispatch = useDispatch();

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

    // function handleDragEnd(event: DragEndEvent) {
    //     console.log("Drag ended:", event);
    // }
    function handleDragEnd(event: DragEndEvent) {
        const { active, over } = event;
        console.log(`Active: ${active.id}, Over: ${over?.id}`);

        if (active.id !== over?.id) {
            const oldColIndex = board.columns.findIndex(col => col.id === active.id);
            const newColIndex = board.columns.findIndex(col => col.id === over?.id);
            dispatch(setColumns(arrayMove(board.columns, oldColIndex, newColIndex)));
        }
    }

    return (
        <div className="board-page">
            <h2 className="text-xl font-semibold mb-4">Board</h2>
            <DndContext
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
            </DndContext>
        </div>
    );
}