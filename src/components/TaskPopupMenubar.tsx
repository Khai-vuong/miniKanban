import {
    Menubar,
    MenubarContent,
    MenubarMenu,
    MenubarTrigger,
} from "@/components/ui/menubar"

import { Input, Button, Calendar } from "./ui"

import { Plus, Clock, UsersRound, MoveRight, Paintbrush } from "lucide-react"
import type { Tag, Task } from "../types"
import { useState } from "react"
import toast from "react-hot-toast"

import { TagInSelect } from "../utils/Tag"
import { useDispatch, useSelector } from "react-redux"
import type { RootState } from "../store/store"
import { setTasks, setColumns, setAllTags } from "../store/Slices/Board.slice"
import { except } from "../utils/arrayUtils"
import { MemberInSelect } from "../utils/ramdonUI"

import { HexColorPicker } from "react-colorful";


interface TaskPopupMenubarProps {
    task: Task
}

export default function TaskPopupMenubar({ task }: TaskPopupMenubarProps) {
    const dispatch = useDispatch();
    const { allUsers, allTags, tasks, columns } = useSelector((state: RootState) => state.board);

    // Get the most up-to-date task from the store
    const currentTask = tasks.find(t => t.id === task.id) || task;

    //Create new tag states
    const [isCreatingTag, setisCreatingTag] = useState(false);
    const [newTagColor, setNewTagColor] = useState<string>("#207bd7");
    const [newTagTitle, setNewTagTitle] = useState<string>("");

    const [newCoverColor, setNewCoverColor] = useState<string>(task.color ?? "#ffffff");

    const [searchTagName, setSearchTagName] = useState<string>("");
    const [searchMemberName, setSearchMemberName] = useState<string>("");


    const addMember = (user: string) => {
        const updatedTasks = tasks.map((t) =>
            t.id === task.id ? { ...t, assignees: [...t.assignees, user] } : t
        );
        dispatch(setTasks(updatedTasks));
        toast(`Member ${user} added to task "${task.title}"`);
    }

    const addTag = (tag: Tag) => {
        const updatedTasks = tasks.map((t) =>
            t.id === task.id ? { ...t, tags: [...t.tags, tag] } : t
        );
        dispatch(setTasks(updatedTasks));
        toast(`Tag "${tag.name}" added to task "${task.title}"`);
    }

    const changeDueDate = (date: Date | undefined) => {
        if (!date) return;

        // Get the date components in local timezone to avoid timezone issues
        const year = date.getFullYear();
        const month = (date.getMonth() + 1).toString().padStart(2, '0'); // getMonth() is 0-indexed
        const day = date.getDate().toString().padStart(2, '0');

        // Format as DD-MM-YYYY to match your expected format
        const formattedDate = `${day}-${month}-${year}`;

        toast(`Due date changed to: ${formattedDate}`);

        const updatedTasks = tasks.map((t) =>
            t.id === task.id ? { ...t, dueDate: formattedDate } : t
        );
        dispatch(setTasks(updatedTasks));
    };

    const moveToNextColumn = () => {
        const currentColumnIndex = columns.findIndex(col => col.tasks.some(t => t.id == currentTask.id));
        let currentColumn = columns[currentColumnIndex];
        let nextColumn = columns[currentColumnIndex + 1];

        if (!currentColumn) { toast.error('Something is REALLY wrong bro') }
        if (!nextColumn) {
            toast.error(`Task "${task.title}" is already in the last column.`, {
                position: "top-right",
                duration: 2000
            });
            return;
        }

        if (nextColumn.tasks.length === nextColumn.bandwidth) {
            toast.error(`The next column ${nextColumn.title} is full.`, {
                position: "top-right",
                duration: 2000
            });
            return;
        }

        const sourceTaskList = currentColumn.tasks.filter(t => t.id !== currentTask.id);
        const destTaskList = [...nextColumn.tasks, currentTask];

        currentColumn = { ...currentColumn, tasks: sourceTaskList }
        nextColumn = { ...nextColumn, tasks: destTaskList }

        const newColumns = columns.map((col) => {
            return col.id === currentColumn.id ? currentColumn : col.id === nextColumn.id ? nextColumn : col;
        });

        dispatch(setColumns(newColumns));
        toast.success(`Task "${task.title}" moved to column "${nextColumn.title}"`);
    }

    const createNewTag = () => {
        const newTag: Tag = {
            id: allTags.length.toString(),
            name: newTagTitle,
            color: newTagColor
        }

        const updatedAllTags = [...allTags, newTag];
        dispatch(setAllTags(updatedAllTags));
        toast.success(`Tag "${newTag.name}" created successfully!`);

        setisCreatingTag(false);
    }

    const changeCoverColor = (color: string) => {
        setNewCoverColor(color);

        const updatedTasks = tasks.map((t) =>
            t.id === task.id ? { ...t, color } : t
        );
        dispatch(setTasks(updatedTasks));
    }

    return (
        <Menubar className="border-none bg-transparent shadow-none p-0 text-sm">
            {/* Tag Menu */}
            <MenubarMenu>
                <MenubarTrigger className="border-none bg-transparent hover:bg-gray-100 px-2 py-0.5 rounded font-semibold">
                    <Plus size={16} className="mr-1" />Tag
                </MenubarTrigger>
                <MenubarContent className="text-sm">
                    <div>
                        {isCreatingTag ? (
                            <>
                                <div className="flex items-center gap-2 font-semibold p-1">
                                    <span>Task title:</span>
                                    <Input
                                        placeholder="Title goes here!"
                                        className="flex-1"
                                        value={newTagTitle}
                                        onChange={e => setNewTagTitle(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="flex justify-center p-3 gap-2">
                                    <HexColorPicker color={newTagColor} onChange={setNewTagColor} />
                                    <div className="w-6 h-6 mt-2" style={{ backgroundColor: newTagColor, color: newTagColor }}></div>
                                </div>
                                <div className="flex flex-row-reverse gap-2 p-1">
                                    <Button variant="outline" size="sm" className="border-2 border-black" onClick={() => setisCreatingTag(false)}>Cancel</Button>
                                    <Button variant="default" size="sm" onClick={createNewTag}>Create</Button>
                                </div>
                            </>

                        ) : (
                            <>
                                <Input
                                    placeholder="Search for tag"
                                    className="text-sm font-semibold"
                                    onChange={(e) => setSearchTagName(e.target.value)}
                                />
                                <div
                                    className="mt-2 max-h-32 min-h-[80px] overflow-y-auto rounded-md p-2 bg-gray-50 border"
                                    style={{
                                        scrollbarWidth: 'thin',
                                        scrollBehavior: 'smooth'
                                    }}
                                    onWheel={(e) => {
                                        e.currentTarget.scrollTop += e.deltaY;
                                    }}
                                >
                                    <div className="space-y-1">
                                        {except(allTags, currentTask.tags)
                                            .filter(tag => tag.name.toLowerCase().includes(searchTagName.toLowerCase()))
                                            .map(tag => <TagInSelect key={tag.id} tag={tag} onClick={() => addTag(tag)} />)}
                                    </div>
                                    <Button variant={'outline'} size="sm" className="w-full mt-2 font-semibold" onClick={() => {
                                        setisCreatingTag(true);
                                        toast('Creating a new tag...');
                                    }}>
                                        Create a new tag
                                    </Button>
                                </div>
                            </>
                        )}
                    </div>
                </MenubarContent>
            </MenubarMenu >

            {/* Due Date Menu */}
            < MenubarMenu >
                <MenubarTrigger className="border-none bg-transparent hover:bg-gray-100 px-2 py-0.5 rounded font-semibold">
                    <Clock size={16} className="mr-1" />Due date
                </MenubarTrigger>
                <MenubarContent className="text-sm">
                    <Calendar
                        mode="single"
                        selected={currentTask.dueDate ? new Date(currentTask.dueDate) : undefined}
                        onSelect={(date) => changeDueDate(date)}
                        className="w-full h-[200px] sm:h-[250px]"
                    />
                </MenubarContent>
            </MenubarMenu >

            {/* Members Menu */}
            < MenubarMenu >
                <MenubarTrigger className="border-none bg-transparent hover:bg-gray-100 px-2 py-0.5 rounded font-semibold">
                    <UsersRound className="mr-1" size={16} />Members
                </MenubarTrigger>
                <MenubarContent>
                    <p>Member</p>
                    <Input
                        placeholder="Search for member"
                        className="text-sm font-semibold"
                        onChange={(e) => setSearchMemberName(e.target.value)}
                    />
                    <div
                        className="mt-2 max-h-32 min-h-[80px] overflow-y-auto rounded-md p-2 bg-gray-50 border"
                        style={{
                            scrollbarWidth: 'thin',
                            scrollBehavior: 'smooth'
                        }}
                        onWheel={(e) => {
                            e.currentTarget.scrollTop += e.deltaY;
                        }}
                    >
                        <div className="space-y-1">
                            {(
                                except(allUsers, currentTask.assignees)
                                    .filter(user => user.toLowerCase().includes(searchMemberName.toLowerCase()))
                                    .map((user, idx) => (<MemberInSelect key={idx} member={user} onClick={addMember} />))
                            )}
                        </div>
                    </div>
                </MenubarContent>
            </MenubarMenu >

            <MenubarMenu>
                <MenubarTrigger>
                    <Paintbrush className="mr-1" size={16} />Cover color
                </MenubarTrigger>
                <MenubarContent>
                    <HexColorPicker color={newCoverColor} onChange={(color) => changeCoverColor(color)} />
                </MenubarContent>
            </MenubarMenu>

            {/* Move menu */}
            < MenubarMenu >
                <MenubarTrigger className="border-none bg-transparent hover:bg-gray-100 px-2 py-0.5 rounded font-semibold"
                    onClick={moveToNextColumn}>
                    <MoveRight className="mr-1" size={16} />Move
                </MenubarTrigger>
            </MenubarMenu >
        </Menubar >
    )
}