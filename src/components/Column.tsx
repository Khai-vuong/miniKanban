import type { Column, Task } from "../types"
import { useDroppable } from "@dnd-kit/core";
import { useSortable } from "@dnd-kit/sortable";
import TaskComponent from "./Task";

import { Keyboard } from "lucide-react";

// export interface Column {
//   id: string;
//   order: number;
//   title: string;
//   tasks: Task[];
//   bandwidth?: number;
// }

type ColumnProps = {
    column: Column;
}

export default function ColumnComponent(props: ColumnProps) {
    const { column } = props;
    const { attributes, listeners, setNodeRef: sortableRef, transform, transition, isDragging } = useSortable({
        id: column.id,
    });

    const { setNodeRef: droppableRef, isOver } = useDroppable({
        id: column.id,
    });

    const style = {
        transform: `translate3d(${transform?.x || 0}px, ${transform?.y || 0}px, 0)`,
        transition
    }

    return (
        <div ref={sortableRef} {...attributes} style={style}
            className={`bg-slate-300 shadow-md rounded-lg p-4 m-2 flex flex-col border-2 z-10
                focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-opacity-50
                ${isOver ? 'border-green-500 bg-green-100' : 'border-gray-400'}
            `}
        >
            {/* Column header - this part is draggable for column reordering */}
            <div className="border-b-2 p-4 grid grid-cols-5 grid-rows-1" {...listeners}>
                <h2 className="text-lg font-bold text-center col-start-2 col-end-5">
                    {column.title}
                </h2>
                {isDragging && (
                    <div className="flex items-center justify-center col-start-5">
                        <Keyboard />
                    </div>
                )}
            </div>

            {/* Task area - this is droppable for tasks */}
            <div ref={droppableRef} className="flex-1 min-h-[200px]">
                <ul>
                    {column.tasks.map(task => (
                        <TaskComponent key={task.id} task={task} />
                    ))}
                </ul>
            </div>
        </div>
    );
}




// export default function ColumnComponent(props: ColumnProps) {
//     const { column } = props;
//     const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
//         id: column.id,
//     });

//     const style = {
//         transform: `translate3d(${transform?.x || 0}px, ${transform?.y || 0}px, 0)`,
//         transition
//     }

//     return (
//         <div ref={setNodeRef} {...attributes} {...listeners} style={style}
//             className="bg-slate-300 shadow-md rounded-lg p-4 m-2 flex flex-col border-2 border-gray-400
//                        focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-opacity-50
//                        focus:border-blue-500 transition-all duration-200"
//         >
//             <h2 className="text-lg font-bold text-center border-b-2 p-4">{column.title}</h2>
//             <ul>
//                 {column.tasks.map(task => (
//                     <TaskComponent key={task.id} task={task} />
//                 ))}
//             </ul>
//         </div>
//     );
// }
