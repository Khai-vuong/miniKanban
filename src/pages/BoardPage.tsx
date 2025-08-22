import {
    DndContext,
    DragOverlay,
} from "@dnd-kit/core";
import {
    SortableContext,
    horizontalListSortingStrategy
} from "@dnd-kit/sortable";

// import RootState from your store definition instead of @reduxjs/toolkit/query
import type { RootState } from "../store/store";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setColumns, setAllUsers, setAllTags, setTasks } from "../store/Slices/Board.slice";

import { getColumns } from "../services/Column.service";
import ColumnComponent from "../components/Column";
import ColumnPlaceholder from "../components/ColumnPlaceholder";
import { useBoardDragAndDrop } from "../hooks/useBoardDragAndDrop.tsx";
import { getUsers } from "../services/User.service.ts";
import { getTags } from "../services/Tag.service.ts";
import { getTasks } from "../services/Task.service.ts";


export default function BoardPage() {

    const board = useSelector((state: RootState) => state.board);
    const dispatch = useDispatch();

    const {
        sensors,
        customCollisionDetection,
        handleDragStart,
        handleDragEnd,
        getActiveDragItem
    } = useBoardDragAndDrop();

    useEffect(() => {
        getColumns()
            .then(columns => {
                dispatch(setColumns(columns));
            });

        getUsers()
            .then(users => {
                dispatch(setAllUsers(users));
            });

        getTags()
            .then(tags => {
                dispatch(setAllTags(tags));
            });

        getTasks()
            .then(tasks => {
                dispatch(setTasks(tasks));
            });
    }, []);

    return (
        <div className="board-page">
            <h2 className="text-xl font-semibold mb-4">Board</h2>
            <DndContext
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
                sensors={sensors}
                collisionDetection={customCollisionDetection}
            >
                <SortableContext
                    items={board.columns.map(column => column.id)}
                    strategy={horizontalListSortingStrategy}
                >
                    <div className="flex flex-row">
                        {board.columns.map(column => (
                            <ColumnComponent key={column.id} column={column} />
                        ))}
                        <ColumnPlaceholder />
                    </div>
                </SortableContext>

                <DragOverlay>
                    <>
                        {getActiveDragItem()}
                    </>
                </DragOverlay>
            </DndContext>
        </div>
    );
}