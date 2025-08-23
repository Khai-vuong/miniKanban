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

import { Menubar, MenubarMenu, MenubarTrigger, MenubarContent } from "@radix-ui/react-menubar";
import { ChevronDown } from "lucide-react";

function BoardSetting() {
    return (
        <Menubar className="m-4 mr-0">
            <MenubarMenu>
                <MenubarTrigger className="flex">Your Board! <ChevronDown /></MenubarTrigger>
                <MenubarContent
                    className="z-[9999] border-2 rounded-md shadow-lg bg-white
                              data-[state=open]:animate-in data-[state=closed]:animate-out
                              data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0
                              data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95
                              data-[side=bottom]:slide-in-from-top-2 data-[side=top]:slide-in-from-bottom-2
                              duration-200 ease-out"
                >
                    <div className="h-[40vh] w-[15vw] bg-amber-300 p-4">
                        No content yet!
                    </div>
                </MenubarContent>
            </MenubarMenu>
        </Menubar>
    )
}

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
                    <BoardSetting />

                    <div className="flex flex-row w-[100vw] overflow-x-auto overflow-y-hidden p-4 pr-0 min-h-[600px]">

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