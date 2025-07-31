import { DndContext, type DragEndEvent } from "@dnd-kit/core";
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

    useEffect(() => {
        getColumns()
            .then(columns => {
                dispatch(setColumns(columns));
            });
        getTasks()
            .then(tasks => {
                dispatch(setTasks(tasks));
            });
    }, []);

    function handleDragEnd(event: DragEndEvent) {
        console.log("Drag ended:", event);
    }

    return (
        <div className="board-page">
            <h2 className="text-xl font-semibold mb-4">Board</h2>
            <DndContext onDragEnd={handleDragEnd}>
                {board.columns.map(column => (
                    <ColumnComponent key={column.id} column={column} />
                ))}
            </DndContext>
        </div>
    );
}